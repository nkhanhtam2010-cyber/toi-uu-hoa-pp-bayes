function parseMeta(slug: string, raw: string) {
  const pick = (key: string): string => {
    const match = raw.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
    return match ? match[1].trim().replace(/^"|"$/g, '') : '';
  };

  return {
    slug,
    title: pick('title') || slug,
    excerpt: pick('excerpt'),
    date: pick('date'),
    tags: (pick('tags') || '').split(',').map((t) => t.trim()).filter(Boolean),
    readingTime: pick('readingTime') || '—',
  };
}

const modules = import.meta.glob('../content/posts/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readingTime: string;
}

export interface Post extends PostMeta {
  raw: string;
}

export const posts: Post[] = Object.entries(modules).map(([path, raw]) => {
  // Tên file dạng YYYY-MM-DD-slug.md -> slug là phần sau ngày
  const filename = path.split('/').pop() ?? path;
  const slug = filename.replace(/^\d{4}-\d{2}-\d{2}-/, '').replace(/\.md$/, '');
  return { ...parseMeta(slug, raw), raw };
});

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export const sortedPosts: Post[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
