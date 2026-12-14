import intro from '../content/posts/2025-12-01-van-hanh-thi-nghiem-thich-ung.md?raw';
import overview from '../content/posts/2025-12-14-khai-quat-huong-nghien-cuu.md?raw';
import notation from '../content/posts/2025-11-20-ky-hieu-va-quy-uoc-bayes.md?raw';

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

const sources: Record<string, string> = {
  'khai-quat-huong-nghien-cuu': overview,
  'van-hanh-thi-nghiem-thich-ung': intro,
  'ky-hieu-va-quy-uoc-bayes': notation,
};

function parseMeta(slug: string, raw: string): PostMeta {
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

export const posts: Post[] = Object.entries(sources).map(([slug, raw]) => ({
  ...parseMeta(slug, raw),
  raw,
}));

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export const sortedPosts: Post[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}
