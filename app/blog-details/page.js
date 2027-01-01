import generateStylesheetObject from '@/common/generateStylesheetsObject';
import CustomCursor from '@/components/home-redesign/CustomCursor';
import ScrollReveal from '@/components/home-redesign/ScrollReveal';
import Navbar from '@/components/home-redesign/Navbar';
import Footer from '@/components/home-redesign/Footer';
import { supabase } from '@/lib/supabase';
import { findStaticPost } from '@/common/blogPosts';
import BlogDetail from '@/components/blog-details/BlogDetail';

// Every article gets its own title, description and address in Google.
export async function generateMetadata({ searchParams }) {
  const slug = (await searchParams)?.slug;
  let post = null;
  if (slug) {
    try {
      const { data } = await supabase.from('blog_posts').select('title,excerpt').eq('slug', slug).eq('status', 'published').limit(1);
      post = data?.[0] || null;
    } catch { /* use the built-in posts */ }
    post = post || findStaticPost(slug);
  }
  return {
    title: post?.title || 'Blog',
    description: post?.excerpt || undefined,
    alternates: { canonical: post ? `/blog-details/?slug=${encodeURIComponent(slug)}` : '/blog-grid-3column/' },
    icons,
  };
}

const icons = {
    icon: '/assets/imgs/favicon.ico',
    shortcut: '/assets/imgs/favicon.ico',
    other: generateStylesheetObject([
      '/assets/css/plugins.css',
      '/assets/css/redesign.css',
    ]),
};

export default function BlogDetailsPage() {
  return (
    <div className="redesign">
      <CustomCursor />
      <ScrollReveal />
      <Navbar />
      <main>
        <BlogDetail />
      </main>
      <Footer />
    </div>
  );
}
