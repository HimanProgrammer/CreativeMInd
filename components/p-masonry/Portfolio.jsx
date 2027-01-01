'use client';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { supabase } from '@/lib/supabase';
import { SITE } from '@/lib/siteConfig';
import { INSTAGRAM_REELS } from '@/common/instagramReels';
import s from './work.module.css';

// "no-anim" keeps the site-wide GlobalScrollReveal from hiding elements here.
const NA = 'no-anim';
const FIELDS = 'id,title,category,image_url,thumbnail_url,video_url,website_url,tags,created_at';
const DESIGNS_STEP = 24;
const WHATSAPP = `https://wa.me/${SITE.phoneTel.replace(/\D/g, '')}`;

const ytId = (url) => (url?.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/) || [])[1] || null;
const isYtThumb = (url) => /ytimg\.com|img\.youtube\.com/.test(url || '');
const hostOf = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url || ''; }
};
const norm = (t) => (t || '').toLowerCase().replace(/#\w+/g, '').replace(/[^\p{L}\p{N}]+/gu, '');

function toVideo(i) {
  const id = ytId(i.video_url);
  if (!id) return null;
  return {
    id,
    title: !i.title || i.title === 'YouTube Video' ? 'Client reel' : i.title,
    poster: i.thumbnail_url && !isYtThumb(i.thumbnail_url)
      ? i.thumbnail_url
      : `https://i.ytimg.com/vi/${id}/oardefault.jpg`,
    client: (i.tags || []).includes('client work'),
    date: i.created_at || '',
    portrait: !/watch\?v=|youtu\.be\//.test(i.video_url),
  };
}

const IG_VIDEOS = INSTAGRAM_REELS.map((r) => ({
  ...r, instagram: true, portrait: true, client: false, poster: `/assets/imgs/reels/${r.id}.jpg`,
}));

// YouTube answers a missing vertical thumbnail with a tiny grey picture, so a
// 120px-wide result means "use the standard thumbnail instead".
function Poster({ video, eager }) {
  const ref = useRef(null);
  const fallback = video.instagram ? video.poster : `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  const check = (el) => {
    if (el && el.complete && el.naturalWidth <= 120 && el.src !== fallback) el.src = fallback;
  };
  useEffect(() => { check(ref.current); });
  return (
    <img
      ref={ref} className={NA} src={video.poster} alt="" decoding="async"
      loading={eager ? 'eager' : 'lazy'}
      onLoad={(e) => check(e.currentTarget)}
      onError={(e) => { if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback; }}
    />
  );
}

const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
);

function Heading({ title, note, children }) {
  return (
    <div className={s.head}>
      <div>
        <h2 className={NA}>{title}</h2>
        <p className={NA}>{note}</p>
      </div>
      {children}
    </div>
  );
}

export default function Portfolio({ initialItems = [] }) {
  const [items, setItems] = useState(initialItems);
  const [feed, setFeed] = useState([]);
  const [ready, setReady] = useState(initialItems.length > 0);
  const [tab, setTab] = useState('all');
  const [videoTab, setVideoTab] = useState('all');
  const [shown, setShown] = useState(DESIGNS_STEP);
  const [open, setOpen] = useState(null); // { list: 'videos' | 'designs' | 'logos', index }

  const refresh = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('portfolio_items').select(FIELDS).order('created_at', { ascending: false });
      if (!error && data) setItems(data);
    } catch { /* offline or not configured: keep what we have */ }
    setReady(true);
  }, []);

  // Admin edits show up live; new YouTube Shorts join from /api/reels.
  useEffect(() => {
    refresh();
    fetch('/api/reels').then((r) => r.json()).then((j) => setFeed(j.reels || [])).catch(() => {});
    let channel;
    try {
      channel = supabase.channel('portfolio_items_live')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'portfolio_items' }, refresh)
        .subscribe();
    } catch { /* realtime unavailable */ }
    return () => { if (channel) supabase.removeChannel(channel); };
  }, [refresh]);

  const { videos, sites, logos, designs } = useMemo(() => {
    const saved = items.filter((i) => i.video_url).map(toVideo).filter(Boolean);
    const ids = new Set(saved.map((v) => v.id));
    const titles = new Set(saved.map((v) => norm(v.title)));
    const fresh = feed
      .filter((r) => {
        const t = norm(r.title);
        const known = ids.has(r.id) || [...titles].some((x) => x && (t.startsWith(x.slice(0, 18)) || x.startsWith(t)));
        return !known;
      })
      .map((r) => toVideo({ title: r.title.replace(/\s*#\w+/g, ''), video_url: r.url, created_at: r.published }));
    const pics = items.filter((i) => !i.video_url && !i.website_url && i.image_url?.startsWith('http'));
    return {
      // Newest first, wherever the reel lives.
      videos: [...fresh, ...saved, ...IG_VIDEOS].sort((a, b) => b.date.localeCompare(a.date)),
      sites: items.filter((i) => i.website_url),
      logos: pics.filter((i) => i.category === 'Logo'),
      designs: pics.filter((i) => i.category !== 'Logo'),
    };
  }, [items, feed]);

  const videoList = videos.filter((v) =>
    videoTab === 'all' ? true : videoTab === 'client' ? v.client : !v.client);
  const lists = { videos: videoList, designs, logos };
  const current = open ? lists[open.list][open.index] : null;

  const close = useCallback(() => setOpen(null), []);
  const total = open ? lists[open.list].length : 0;
  const step = useCallback((d) => {
    setOpen((o) => (o ? { ...o, index: (o.index + d + total) % total } : o));
  }, [total]);

  const tabs = [
    ['all', 'All work', null],
    ['videos', 'Videos', videos.length],
    ['sites', 'Websites', sites.length],
    ['logos', 'Logos', logos.length],
    ['designs', 'Social media', designs.length],
  ].filter(([k, , n]) => k === 'all' || n > 0);
  const show = (k) => tab === 'all' || tab === k;

  const bodyRef = useRef(null);
  const pick = (k) => {
    setTab(k);
    const top = bodyRef.current?.getBoundingClientRect().top;
    if (top < 0) window.scrollTo({ top: window.scrollY + top - 90 });
  };

  // Hero wall: three columns of real reel covers.
  const wall = videos.slice(0, 15);
  const columns = [0, 1, 2].map((c) => wall.filter((_, i) => i % 3 === c)).filter((c) => c.length > 1);

  return (
    <div className={s.page}>
      <header className={s.hero}>
        <div className={s.heroText}>
          <h1 className={NA}>Work that gets your business noticed</h1>
          <p className={NA}>
            Reels, websites, logos and social media designs we have made for our clients and for Creative Mind.
          </p>
          <div className={s.actions}>
            <button type="button" className={`${NA} ${s.solid}`} onClick={() => { setTab('videos'); bodyRef.current?.scrollIntoView({ behavior: 'smooth' }); }}>
              <Play /> Watch the videos
            </button>
            <a className={s.ghost} href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp us</a>
          </div>
          <ul className={s.counts}>
            {tabs.slice(1).map(([k, label, n]) => (
              <li key={k}><b>{n}</b> {label.toLowerCase()}</li>
            ))}
          </ul>
        </div>
        <div className={s.window} aria-hidden="true">
          <div className={s.wall}>
            {columns.map((col, c) => (
              <div key={c} className={s.column}>
                {[...col, ...col].map((v, i) => (
                  <div key={i} className={s.frame}><Poster video={v} eager={i < 2} /></div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </header>

      <div ref={bodyRef} className={s.body}>
        <div className={s.tabs} role="group" aria-label="Filter work">
          <div>
            {tabs.map(([k, label, n]) => (
              <button key={k} type="button" className={NA} aria-pressed={tab === k} onClick={() => pick(k)}>
                {label}{n !== null && <span>{n}</span>}
              </button>
            ))}
          </div>
        </div>

        {!ready && <p className={`${NA} ${s.loading}`}>Loading our work…</p>}

        {show('videos') && videos.length > 0 && (
          <div className={s.block} id="reels">
            <Heading title="Videos" note="Tap any reel to play it here.">
              {videos.some((v) => v.client) && (
                <div className={s.sub} role="group" aria-label="Filter videos">
                  {[['all', 'All'], ['own', 'Creative Mind'], ['client', 'Client work']].map(([k, l]) => (
                    <button key={k} type="button" className={NA} aria-pressed={videoTab === k} onClick={() => setVideoTab(k)}>{l}</button>
                  ))}
                </div>
              )}
            </Heading>
            <div className={s.reels}>
              {videoList.map((v, i) => (
                <button key={v.id} type="button" className={`${NA} ${s.reel}`} onClick={() => setOpen({ list: 'videos', index: i })} aria-label={`Play video: ${v.title}`}>
                  <span className={s.screen}>
                    <Poster video={v} />
                    <span className={s.play}><Play /></span>
                  </span>
                  <span className={s.name}>{v.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {show('sites') && sites.length > 0 && (
          <div className={s.block}>
            <Heading title="Websites" note="Live sites. Each one opens in a new tab." />
            <div className={s.sites}>
              {sites.map((i) => (
                <a key={i.id} href={i.website_url} target="_blank" rel="noreferrer" className={s.site}>
                  <span className={s.shot}>
                    {/* Saved screenshot if we have one, otherwise an automatic preview. */}
                    <img
                      className={NA} alt="" loading="lazy" decoding="async"
                      src={`/assets/imgs/sites/${hostOf(i.website_url)}.jpg`}
                      onError={(e) => {
                        const auto = `https://s.wordpress.com/mshots/v1/${encodeURIComponent(i.website_url)}?w=1200`;
                        if (e.currentTarget.src !== auto) e.currentTarget.src = auto;
                      }}
                    />
                  </span>
                  <span className={s.siteName}>
                    <b>{i.title || hostOf(i.website_url)}</b>
                    <span>{hostOf(i.website_url)} ↗</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        {show('logos') && logos.length > 0 && (
          <div className={s.block}>
            <Heading title="Logos" note="Marks and brand identities." />
            <div className={s.logos}>
              {logos.map((i, n) => (
                <button key={i.id} type="button" className={`${NA} ${s.pic}`} onClick={() => setOpen({ list: 'logos', index: n })} aria-label={`View logo design ${n + 1}`}>
                  <img className={NA} src={i.image_url} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </div>
        )}

        {show('designs') && designs.length > 0 && (
          <div className={s.block}>
            <Heading title="Social media" note="Posts, campaigns and creatives." />
            <div className={s.masonry}>
              {designs.slice(0, shown).map((i, n) => (
                <button key={i.id} type="button" className={`${NA} ${s.pic}`} onClick={() => setOpen({ list: 'designs', index: n })} aria-label={`View social media design ${n + 1}`}>
                  <img
                    className={NA} src={i.thumbnail_url || i.image_url} alt="" loading="lazy" decoding="async"
                    onError={(e) => { if (e.currentTarget.src !== i.image_url) e.currentTarget.src = i.image_url; }}
                  />
                </button>
              ))}
            </div>
            {shown < designs.length && (
              <button type="button" className={`${NA} ${s.more}`} onClick={() => setShown((x) => x + DESIGNS_STEP)}>
                Show more designs ({designs.length - shown} left)
              </button>
            )}
          </div>
        )}
      </div>

      <div className={s.cta}>
        <h2 className={NA}>Want work like this for your business?</h2>
        <p className={NA}>Tell us what you need on WhatsApp: {SITE.phone}</p>
        <a className={s.solid} href={WHATSAPP} target="_blank" rel="noreferrer">Start on WhatsApp</a>
      </div>

      {current && (
        <Viewer item={current} kind={open.list} index={open.index} total={total} onClose={close} onStep={step} />
      )}
    </div>
  );
}

function Viewer({ item, kind, index, total, onClose, onStep }) {
  const closeRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const before = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => { document.body.style.overflow = overflow; before?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onStep(1);
      else if (e.key === 'ArrowLeft') onStep(-1);
      else if (e.key === 'Tab') {
        const f = [...boxRef.current.querySelectorAll('button, a, iframe')];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  const video = kind === 'videos';
  return createPortal(
    <div ref={boxRef} className={s.viewer} role="dialog" aria-modal="true" aria-label={video ? item.title : 'Design preview'} onClick={onClose}>
      <button ref={closeRef} type="button" className={`${NA} ${s.close}`} onClick={onClose} aria-label="Close">✕</button>
      {total > 1 && <button type="button" className={`${NA} ${s.prev}`} onClick={(e) => { e.stopPropagation(); onStep(-1); }} aria-label="Previous">‹</button>}
      <div className={s.stage} onClick={(e) => e.stopPropagation()}>
        {video ? (
          <iframe
            key={item.id} title={item.title}
            className={item.portrait ? s.tall : s.wide}
            src={item.instagram
              ? `https://www.instagram.com/reel/${item.id}/embed/`
              : `https://www.youtube.com/embed/${item.id}?autoplay=1&rel=0&playsinline=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <img key={item.id} className={NA} src={item.image_url} alt={`${item.category === 'Logo' ? 'Logo' : 'Social media'} design by Creative Mind IT Solutions`} />
        )}
        <div className={s.caption}>
          <span>{video ? item.title : ''}</span>
          {video && (
            <a href={item.instagram ? `https://www.instagram.com/reel/${item.id}/` : `https://www.youtube.com/shorts/${item.id}`} target="_blank" rel="noreferrer">
              {item.instagram ? 'Instagram' : 'YouTube'} ↗
            </a>
          )}
          <span>{index + 1} / {total}</span>
        </div>
      </div>
      {total > 1 && <button type="button" className={`${NA} ${s.next}`} onClick={(e) => { e.stopPropagation(); onStep(1); }} aria-label="Next">›</button>}
    </div>,
    document.body
  );
}
