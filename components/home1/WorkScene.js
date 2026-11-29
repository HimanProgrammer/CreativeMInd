// Three.js "card tunnel" for the /home1 work section.
// A curved tunnel lined with Creative Mind's real design work. The camera
// flies in, looks down on a spotlit floor, then featured projects lift off the
// wall one at a time. Background/fog: brand navy #001140; light: white.
import * as THREE from 'three';
import ATLAS from './atlas.json';

const NAVY = new THREE.Color('#001140');
const WHITE = new THREE.Color('#ffffff');

const R = 13;                // tunnel radius
const LEN = 170;             // tunnel length
const CARD_W = 3.0, CARD_H = 3.1, GAP = 0.3;
const FLOOR_Y = -R * 0.62;   // floor cuts the bottom of the circle

// gentle S-bend so the tunnel curves away like the reference
const bendX = (z) => Math.sin(z * 0.022) * 13;
const bendY = (z) => Math.sin(z * 0.017 + 0.6) * 1.2;

function radialTexture(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  stops.forEach(([o, col]) => grd.addColorStop(o, col));
  g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createWorkScene(canvas, { mobile = false, featured = [], onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = NAVY.clone();
  scene.fog = new THREE.Fog(NAVY.clone(), 35, 130);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
  const loader = new THREE.TextureLoader();

  // ── Wall of cards: one merged mesh, one texture (atlas) → one draw call ──
  const atlasTex = loader.load('/assets/imgs/home1/work-atlas.webp', () => onReady?.());
  atlasTex.colorSpace = THREE.SRGBColorSpace;
  atlasTex.anisotropy = 4;
  // Cards lie upright along the tunnel at each graphic's real proportions: width runs down the tunnel (z),
  // image height runs around the curve, and "up" always points away from the
  // floor, so every picture reads upright and un-mirrored from inside.
  const circ = 2 * Math.PI * R;
  const perRing = Math.floor(circ / (CARD_H + GAP));
  const dAng = (2 * Math.PI) / perRing;
  const verts = [], uvs = [], idx = [], shade = [];
  const slots = []; // wall positions featured cards can lift from
  let n = 0, cell = 0;
  const ITEMS = ATLAS.items; // [u, v, uw, vh, aspect] — each graphic uncropped
  const f = new THREE.Vector3(), U = new THREE.Vector3(), Rv = new THREE.Vector3();
  for (let k = 0; k < perRing; k++) {
    const a = k * dAng + Math.PI / 2 + dAng / 2; // start beside the ceiling line
    const y0 = Math.sin(a) * R;
    if (y0 < FLOOR_Y + 0.9) continue; // leave the floor open
    f.set(Math.cos(a), Math.sin(a), 0);             // viewer looks outward at the card
    U.set(-Math.sin(a), Math.cos(a), 0);            // around the curve…
    if (U.y < 0) U.negate();                         // …pointing up the wall
    Rv.crossVectors(f, U);                           // image right = ±z, never mirrored
    // each row runs down the tunnel; every card keeps its graphic's real aspect
    let z = -((k * 0.37) % 1) * CARD_W;
    while (z > -LEN) {
      const it = ITEMS[(cell++ * 37 + k * 11) % ITEMS.length];
      const [u0, v0, uw, vh, aspect] = it;
      const hh = CARD_H / 2, hw = (CARD_H * aspect) / 2;
      const zc = z - hw;
      const cx = Math.cos(a) * R + bendX(zc), cy = y0 + bendY(zc);
      const corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
      const uvc = [[u0, v0], [u0 + uw, v0], [u0 + uw, v0 + vh], [u0, v0 + vh]];
      corners.forEach(([sx, sy], i) => {
        // follow the bend along the card's length so it hugs the tunnel
        const zz = zc + Rv.z * sx;
        verts.push(Math.cos(a) * R + bendX(zz) + U.x * sy, y0 + bendY(zz) + U.y * sy, zz);
        uvs.push(...uvc[i]);
        // slightly dim cards near the ceiling for depth
        shade.push(...Array(3).fill(0.72 + 0.28 * Math.min(1, Math.abs(Math.cos(a)) + 0.2)));
      });
      idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
      n += 4;
      if (zc < -26 && zc > -50 && (a > Math.PI * 0.75 && a < Math.PI * 1.1)) slots.push({ a, z: zc, cx, cy });
      z -= hw * 2 + GAP;
    }
  }
  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  wallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  wallGeo.setAttribute('color', new THREE.Float32BufferAttribute(shade, 3));
  wallGeo.setIndex(idx);
  const wall = new THREE.Mesh(wallGeo, new THREE.MeshBasicMaterial({ map: atlasTex, vertexColors: true, side: THREE.DoubleSide }));
  scene.add(wall);

  // ── Spotlit floor with the Creative Mind mark at its centre ───────────────
  const SPOT_Z = -32;
  const floorTex = radialTexture([[0, '#ffffff'], [0.3, 'rgba(255,255,255,0.85)'], [0.65, 'rgba(255,255,255,0.25)'], [1, 'rgba(255,255,255,0)']]);
  const floorBase = new THREE.Mesh(new THREE.PlaneGeometry(80, LEN + 40), new THREE.MeshBasicMaterial({ color: NAVY }));
  floorBase.rotation.x = -Math.PI / 2;
  floorBase.position.set(0, FLOOR_Y + bendY(SPOT_Z), -LEN / 2);
  scene.add(floorBase);
  const spot = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshBasicMaterial({ map: floorTex, transparent: true, depthWrite: false }));
  spot.rotation.x = -Math.PI / 2;
  spot.position.set(bendX(SPOT_Z), FLOOR_Y + bendY(SPOT_Z) + 0.01, SPOT_Z);
  scene.add(spot);
  const markTex = loader.load('/assets/imgs/home1/cm-mark.png');
  markTex.colorSpace = THREE.SRGBColorSpace;
  const markMat = new THREE.MeshBasicMaterial({ map: markTex, transparent: true, depthWrite: false, color: NAVY });
  const mark = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6 * (326 / 305)), markMat);
  mark.rotation.x = -Math.PI / 2;
  mark.position.set(spot.position.x, spot.position.y + 0.02, SPOT_Z);
  scene.add(mark);

  // ── Featured projects that lift off the wall ──────────────────────────────
  const feats = featured.map((f, i) => {
    const tex = loader.load(f.img);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    const h = CARD_H, w = h * (f.aspect || 1.6);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true, fog: false })
    );
    const slot = slots[Math.floor(((i + 0.5) / featured.length) * slots.length)] || { a: Math.PI, z: -20, cx: -R, cy: 0 };
    mesh.userData = { slot, w, h };
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  });

  // ── Camera choreography ───────────────────────────────────────────────────
  // keyframes: [progress, camPos, lookAt]
  const P = (x, y, z) => new THREE.Vector3(x, y, z);
  const centre = (z, dy = 0) => P(bendX(z), bendY(z) + dy, z);
  const EYE = FLOOR_Y + 3.4; // eye height above the floor
  const keys = [
    [0.0, P(-5, 0.5, 10), centre(-48, 0)],             // at the mouth, the tunnel sweeping away
    [0.16, centre(-2, 0.6), centre(-42, 0)],
    [0.3, centre(-14, 1.5), centre(-44, -2)],         // deep inside
    [0.42, centre(-20, 3.5), centre(SPOT_Z - 6, FLOOR_Y)], // look down on the spotlight
    [0.52, centre(-24, EYE), centre(-54, EYE + 0.6)],   // eye level, ready for features
    [1.0, centre(-40, EYE), centre(-74, EYE + 0.6)],
  ];
  const tmpP = new THREE.Vector3(), tmpL = new THREE.Vector3();
  const ease = (x) => x * x * (3 - 2 * x);
  function camAt(p) {
    let i = 0;
    while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
    const [p0, a0, l0] = keys[i], [p1, a1, l1] = keys[i + 1];
    const t = ease(THREE.MathUtils.clamp((p - p0) / (p1 - p0), 0, 1));
    tmpP.lerpVectors(a0, a1, t); tmpL.lerpVectors(l0, l1, t);
  }

  const FEAT_START = 0.52;
  let target = 0, current = 0, mx = 0, my = 0, pmx = 0, pmy = 0;
  const look = new THREE.Vector3();

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 72 : 55;
    camera.updateProjectionMatrix();
  }
  resize();

  const clock = new THREE.Clock();
  const fwd = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  let raf = 0, running = true;
  function frame() {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    current += (target - current) * Math.min(1, dt * 5);
    pmx += (mx - pmx) * dt * 2; pmy += (my - pmy) * dt * 2;
    camAt(current);
    camera.position.copy(tmpP).add(P(pmx * 0.4, pmy * 0.25, 0));
    look.copy(tmpL).add(P(pmx * 1.2, pmy * 0.6, 0));
    camera.lookAt(look);

    // featured card choreography
    const fp = (current - FEAT_START) / (1 - FEAT_START);
    camera.getWorldDirection(fwd);
    right.crossVectors(fwd, up).normalize();
    feats.forEach((m, i) => {
      // windows overlap: the next card rises while this one returns
      const local = fp * feats.length - i;
      const last = i === feats.length - 1;
      const first = i === 0;
      const lift = THREE.MathUtils.clamp(Math.min(first ? local / 0.2 + 0.0 : (local + 0.18) / 0.3, last ? 1 : (1.12 - local) / 0.3), 0, 1);
      if (lift <= 0.001) { m.visible = false; return; }
      m.visible = true;
      const k = ease(Math.min(1, lift));
      const { slot } = m.userData;
      // on-wall pose
      const wallPos = P(slot.cx, slot.cy, slot.z);
      const wallQ = new THREE.Quaternion().setFromRotationMatrix(
        new THREE.Matrix4().lookAt(wallPos, P(bendX(slot.z), bendY(slot.z), slot.z), up)
      ).multiply(new THREE.Quaternion().setFromAxisAngle(P(0, 0, 1), 0));
      // presented pose: in front of camera, left of centre on desktop
      const dist = mobile ? 3.9 : 4.0;
      const side = mobile ? 0 : -0.95;
      const lifted = camera.position.clone().addScaledVector(fwd, dist).addScaledVector(right, side).add(P(0, mobile ? 0.55 : 0.15, 0));
      const liftQ = camera.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, mobile ? 0 : 0.18, 0)));
      m.position.lerpVectors(wallPos, lifted, k);
      m.quaternion.slerpQuaternions(wallQ, liftQ, k);
      const s = (mobile ? 1.12 : 1.75) * (1.34 / m.userData.h) * Math.min(1, 1.55 / (m.userData.w / m.userData.h));
      m.scale.setScalar(THREE.MathUtils.lerp(1, s, k));
      m.position.y += Math.sin(t * 1.2 + i) * 0.03 * k;
      m.material.opacity = Math.min(1, lift * 3);
    });

    mark.material.opacity = 0.9;
    renderer.render(scene, camera);
  }
  frame();

  return {
    setProgress(v) { target = THREE.MathUtils.clamp(v, 0, 1); },
    setPointer(x, y) { mx = x; my = y; },
    resize,
    pause() { running = false; cancelAnimationFrame(raf); },
    resume() { if (!running) { running = true; clock.getDelta(); frame(); } },
    dispose() {
      running = false; cancelAnimationFrame(raf);
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) { o.material.map?.dispose(); o.material.dispose(); }
      });
      renderer.dispose();
    },
  };
}
