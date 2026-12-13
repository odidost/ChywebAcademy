import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createClient } from '@supabase/supabase-js';

/**
 * On-demand ISR invalidation for blog routes when an authenticated admin
 * creates, edits, or removes a post—allowing long 24h background TTLs.
 */
export async function POST(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: 'Server not configured' }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let slug: string | undefined;
  try {
    const body = await req.json();
    if (typeof body?.slug === 'string' && body.slug.trim()) {
      slug = body.slug.trim().replace(/^\/+/, '');
    }
  } catch {
    // Empty body is valid when only revalidating /blog
  }

  revalidatePath('/blog');
  revalidatePath('/sitemap.xml');
  if (slug) {
    revalidatePath(`/blog/${slug}`);
  }

  return NextResponse.json({ revalidated: true, slug: slug ?? null });
}
