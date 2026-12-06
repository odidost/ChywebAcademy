import BlogClient from './BlogClient';
import { getPageMetadata } from "@/lib/seo";
import { supabase } from '@/lib/supabase';

export const revalidate = 86400; // Revalidate once per day (on-demand invalidation via /api/revalidate)

export async function generateMetadata() {
  return getPageMetadata('/blog', {
    title: "Blog | Chyweb Academy",
    description: "Learn more about Blog at Chyweb Academy."
  });
}

export default async function BlogPage() {
  // Fetch only published blog posts and strip heavy markdown bodies from RSC props
  const { data: posts } = await supabase
    .from('blog_posts')
    .select('id, title, slug, excerpt, featured_image, published_at, content')
    .eq('published', true)
    .order('published_at', { ascending: false });

  const summaries = (posts || []).map(({ content, ...rest }) => {
    const wordCount = content ? content.trim().split(/\s+/).length : 0;
    return {
      ...rest,
      readTimeMins: Math.max(1, Math.ceil(wordCount / 200)),
    };
  });

  return <BlogClient initialPosts={summaries} />;
}
