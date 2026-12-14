import { Link } from 'react-router-dom';
import { sortedPosts, formatDate, type PostMeta } from '../lib/posts';
import { GridLayer, NetworkCanvas } from '../components/Background';
import { Reveal } from '../components/Reveal';
import { ArrowRight, CalendarDays, Clock } from 'lucide-react';

function PostCard({ post, index }: { post: PostMeta; index: number }) {
  return (
    <Reveal delay={(index % 3) * 80}>
      <Link to={`/hoc/${post.slug}`} className="card post-card">
        <div className="post-tags">
          {post.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <h3 className="post-title">{post.title}</h3>
        <p className="post-excerpt">{post.excerpt}</p>
        <div className="post-meta">
          <span className="meta-item">
            <CalendarDays size={13} />
            {formatDate(post.date)}
          </span>
          <span className="meta-item">
            <Clock size={13} />
            {post.readingTime}
          </span>
          <span className="post-read">
            Đọc tiếp
            <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function BlogPage() {
  return (
    <>
      <section className="page-hero">
        <GridLayer />
        <NetworkCanvas opacity={0.35} />
        <div className="container page-hero-content">
          <p className="eyebrow">Học</p>
          <h1 className="page-title">Ghi nhận &amp; bài viết</h1>
          <p className="page-sub">
            Các ghi nhận tổng hợp, khái niệm nền tảng và tiến trình học tập theo hướng
            nghiên cứu. Nội dung được cập nhật dần theo thời gian.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {sortedPosts.length === 0 ? (
            <p className="empty-note">Chưa có bài viết nào.</p>
          ) : (
            <div className="grid-cards">
              {sortedPosts.map((p, i) => (
                <PostCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
