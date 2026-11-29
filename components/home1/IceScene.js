// Three.js ice-cave fly-through for the /home1 hero.
// The camera travels down an icy tunnel toward a glass Creative Mind mark.
// Brand rule: only navy #001140 and white — every colour here is a mix of the two.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import MARK from './cmMark.json';

const NAVY = new THREE.Color('#001140');
const WHITE = new THREE.Color('#ffffff');
const mix = (t) => NAVY.clone().lerp(WHITE, t);

// ── small 3D value noise (deterministic, no deps) ──────────────────────────
function hash(x, y, z) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  let r = 0;
  for (let dx = 0; dx < 2; dx++)
    for (let dy = 0; dy < 2; dy++)
      for (let dz = 0; dz < 2; dz++) {
        const wt = (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w);
        r += wt * hash(xi + dx, yi + dy, zi + dz);
      }
  return r * 2 - 1;
}
const fbm = (x, y, z) =>
  noise3(x, y, z) * 0.55 + noise3(x * 2.1, y * 2.1, z * 2.1) * 0.28 + noise3(x * 4.3, y * 4.3, z * 4.3) * 0.17;

export const TUNNEL_LEN = 90;
export const LOGO_Z = -TUNNEL_LEN + 14;

export function createIceScene(canvas, { mobile = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = NAVY.clone();
  scene.fog = new THREE.FogExp2(NAVY.clone(), 0.04);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;

  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 200);

  // ── Tunnel: an open cylinder seen from inside, pushed around by noise ─────
  const radial = mobile ? 90 : 160;
  const along = mobile ? 160 : 280;
  const tunnelGeo = new THREE.CylinderGeometry(1, 1, TUNNEL_LEN, radial, along, true);
  tunnelGeo.rotateX(Math.PI / 2); // axis → Z
  tunnelGeo.translate(0, 0, -TUNNEL_LEN / 2 + 6);
  const pos = tunnelGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const FLOOR = -2.9;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const ang = Math.atan2(y, x);
    // chambers + arches: the radius breathes along the tunnel
    const arches = 1 + 0.32 * Math.sin(z * 0.23) + 0.12 * Math.sin(z * 0.61 + 1.3);
    const n = fbm(Math.cos(ang) * 1.6, Math.sin(ang) * 1.6 + z * 0.0, z * 0.18);
    const mid = fbm(Math.cos(ang) * 3.2 + 7, Math.sin(ang) * 3.2, z * 0.38) * 0.16;
    const fine = fbm(Math.cos(ang) * 7, Math.sin(ang) * 7, z * 0.7) * 0.05;
    let r = 5.6 * arches * (1 + n * 0.36 + mid + fine);
    // the far end narrows into the chamber that holds the logo
    const end = THREE.MathUtils.smoothstep(-z, -LOGO_Z + 7, -LOGO_Z + 16);
    r *= 1 - end * 0.55;
    let nx = Math.cos(ang) * r * 1.15;
    let ny = Math.sin(ang) * r * 0.9 + 0.9;
    let floorAmt = 0;
    if (ny < FLOOR) { floorAmt = Math.min(1, (FLOOR - ny) / 2); ny = FLOOR + fine * 0.15; }
    pos.setXYZ(i, nx, ny, z);
    // brightness: lit ice up top, deep navy in cracks, snow on the floor
    let t = 0.02 + 0.34 * Math.pow(THREE.MathUtils.clamp(n * 0.5 + 0.5 + mid, 0, 1), 1.8) + 0.14 * (ny / 7);
    t = THREE.MathUtils.clamp(t + floorAmt * 0.25, 0.02, 0.8);
    const c = mix(t);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  tunnelGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  tunnelGeo.computeVertexNormals();
  const tunnelMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    side: THREE.BackSide,
    roughness: 0.42,
    metalness: 0.05,
    clearcoat: 0.35,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.25,
    flatShading: false,
  });
  scene.add(new THREE.Mesh(tunnelGeo, tunnelMat));

  // ── Glossy frozen floor ───────────────────────────────────────────────────
  const floorMat = new THREE.MeshPhysicalMaterial({
    color: mix(0.12), roughness: 0.06, metalness: 0.3, clearcoat: 1, envMapIntensity: 0.6,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, TUNNEL_LEN), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, FLOOR + 0.02, -TUNNEL_LEN / 2 + 6);
  scene.add(floor);

  // ── Icicles + ice shards ──────────────────────────────────────────────────
  const shardMat = new THREE.MeshPhysicalMaterial({
    color: mix(0.7), roughness: 0.08, transmission: 0.85, thickness: 0.6, ior: 1.31,
    envMapIntensity: 0.8, flatShading: true,
  });
  const shardGeo = new THREE.ConeGeometry(0.13, 1, 6, 1);
  const count = mobile ? 60 : 120;
  const shards = new THREE.InstancedMesh(shardGeo, shardMat, count);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const z = 2 - Math.random() * (TUNNEL_LEN - 22);
    const top = Math.random() > 0.35;
    const len = 0.6 + Math.random() * (top ? 2.4 : 1.4);
    const side = (Math.random() - 0.5) * 2;
    if (top) {
      p.set(side * 3.6, 3.2 + Math.random() * 1.4, z);
      q.setFromEuler(new THREE.Euler(Math.PI + (Math.random() - 0.5) * 0.3, 0, (Math.random() - 0.5) * 0.3));
    } else {
      p.set(Math.sign(side) * (3 + Math.random() * 2), FLOOR + len * 0.4, z);
      q.setFromEuler(new THREE.Euler((Math.random() - 0.5) * 0.5, 0, -Math.sign(side) * (0.2 + Math.random() * 0.5)));
    }
    sc.set(0.5 + Math.random(), len, 0.5 + Math.random());
    m.compose(p, q, sc);
    shards.setMatrixAt(i, m);
  }
  scene.add(shards);

  // ── The glass Creative Mind mark ──────────────────────────────────────────
  const shapes = MARK.map(({ outer, holes }) => {
    const s = new THREE.Shape(outer.map(([x, y]) => new THREE.Vector2(x, y)));
    holes.forEach((h) => s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))));
    return s;
  });
  const markGeo = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.022, bevelSegments: 4, curveSegments: 8,
  });
  markGeo.center();
  const markMat = new THREE.MeshPhysicalMaterial({
    color: WHITE.clone(), roughness: 0.04, metalness: 0, transmission: 1, thickness: 0.9, ior: 1.31,
    attenuationColor: mix(0.7), attenuationDistance: 2.5, clearcoat: 1, envMapIntensity: 2.6,
    emissive: mix(0.25), emissiveIntensity: 0.35,
    iridescence: 0.0,
  });
  const mark = new THREE.Mesh(markGeo, markMat);
  mark.scale.setScalar(5.2);
  const markGroup = new THREE.Group();
  markGroup.position.set(0, 0.6, LOGO_Z);
  markGroup.add(mark);
  // white edge glow behind the glass
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grd.addColorStop(0, 'rgba(255,255,255,0.9)');
    grd.addColorStop(0.35, 'rgba(255,255,255,0.25)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0.55, fog: false, toneMapped: false }));
  glow.scale.set(13, 13, 1);
  glow.position.set(0, 0, -2.5);
  markGroup.add(glow);
  // bright exit behind the chamber, visible from the start through the fog
  const exit = new THREE.Mesh(
    new THREE.CircleGeometry(9, 48),
    new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, fog: false, opacity: 1, toneMapped: false })
  );
  exit.position.set(0, 0.3, -5);
  markGroup.add(exit);
  scene.add(markGroup);

  // ── Lights (all white) ────────────────────────────────────────────────────
  scene.add(new THREE.HemisphereLight(WHITE, NAVY, 0.25));
  const endLight = new THREE.PointLight(WHITE, 140, 50, 1.6);
  endLight.position.set(0, 2, LOGO_Z - 4);
  scene.add(endLight);
  const keyLight = new THREE.PointLight(WHITE, 30, 20, 1.8);
  keyLight.position.set(2.5, 3, LOGO_Z + 6);
  scene.add(keyLight);
  const camLight = new THREE.PointLight(WHITE, 10, 14, 1.8);
  scene.add(camLight);
  const skyLights = [];
  for (let z = -6; z > LOGO_Z + 8; z -= 16) {
    const l = new THREE.PointLight(WHITE, 22, 16, 1.8);
    l.position.set((Math.random() - 0.5) * 3, 4, z);
    scene.add(l); skyLights.push(l);
  }

  // ── Drifting snow / ice dust ──────────────────────────────────────────────
  const dustN = mobile ? 700 : 1600;
  const dustPos = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 10;
    dustPos[i * 3 + 1] = FLOOR + Math.random() * 7;
    dustPos[i * 3 + 2] = 4 - Math.random() * TUNNEL_LEN;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    color: WHITE, size: 0.09, map: glowTex, transparent: true, opacity: 0.8, depthWrite: false, sizeAttenuation: true,
  }));
  scene.add(dust);

  // ── Camera path ───────────────────────────────────────────────────────────
  const START_Z = 4;
  const END_Z = LOGO_Z + (mobile ? 16 : 10.5);
  let target = 0, current = 0, mouseX = 0, mouseY = 0, mx = 0, my = 0;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 78 : 62;
    camera.updateProjectionMatrix();
  }
  resize();

  const clock = new THREE.Clock();
  let raf = 0, running = true;
  function frame() {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    current += (target - current) * Math.min(1, dt * 4.5);
    mx += (mouseX - mx) * dt * 2; my += (mouseY - my) * dt * 2;
    const e = current * current * (3 - 2 * current); // ease
    const z = THREE.MathUtils.lerp(START_Z, END_Z, e);
    camera.position.set(Math.sin(z * 0.08) * 0.6 + mx * 0.5, 0.4 + Math.sin(z * 0.11) * 0.25 + my * 0.3, z);
    camera.lookAt(mx * 0.8, 0.5 + my * 0.4, z - 12);
    camLight.position.copy(camera.position).add(new THREE.Vector3(0, 1, -2));
    // the mark turns slowly and faces the viewer as you arrive
    markGroup.rotation.y = Math.sin(t * 0.35) * 0.35 * (1 - e) + Math.sin(t * 0.5) * 0.08;
    markGroup.rotation.x = Math.sin(t * 0.4) * 0.05;
    markGroup.position.y = 0.6 + Math.sin(t * 0.8) * 0.08;
    glow.material.opacity = 0.35 + e * 0.35 + Math.sin(t * 1.3) * 0.04;
    // drift dust
    const a = dustGeo.attributes.position;
    for (let i = 0; i < dustN; i++) {
      let y = a.getY(i) - dt * 0.12;
      if (y < FLOOR) y = FLOOR + 7;
      a.setY(i, y);
      a.setX(i, a.getX(i) + Math.sin(t * 0.5 + i) * dt * 0.03);
    }
    a.needsUpdate = true;
    renderer.render(scene, camera);
  }
  frame();

  return {
    setProgress(v) { target = THREE.MathUtils.clamp(v, 0, 1); },
    setPointer(x, y) { mouseX = x; mouseY = y; },
    resize,
    pause() { running = false; cancelAnimationFrame(raf); },
    resume() { if (!running) { running = true; clock.getDelta(); frame(); } },
    dispose() {
      running = false; cancelAnimationFrame(raf);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((mm) => { mm.map?.dispose(); mm.dispose(); });
      });
      env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
