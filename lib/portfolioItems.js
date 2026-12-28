// Server-side read of portfolio_items, so the portfolio page arrives with its
// work already in the HTML (fast first paint, visible to Google).
const FIELDS = 'id,title,category,image_url,thumbnail_url,video_url,website_url,tags,created_at';

export async function getPortfolioItems() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(`${url}/rest/v1/portfolio_items?select=${FIELDS}&order=created_at.desc`, {
      headers: { apikey: key },
      next: { revalidate: 300 },
    });
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
}
