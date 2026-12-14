import { Link, useParams } from 'react-router-dom';
import { getPost, formatDate, sortedPosts } from '../lib/posts';
import { marked } from 'marked';
import { GridLayer } from '../components/Background';
import { ArrowLeft, CalendarDays, Clock } from 'lucide-react';

export function PostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPost(slug) : undefined;

  if (!post) {
    return (
      <section className="section">
        <div className="container post-missing">
          <h1>Không tìm thấy bài viết</h1>
          <p>Bài viết bạn tìm kiếm không tồn tại hoặc đã được đổi đường dẫn.</p>
          <Link to="/hoc" className="btn btn-ghost">
            <ArrowLeft size={16} />
            Về trang Học
          </Link>
        </div>
      </section>
    );
  }

  const body = post.raw.split(/^---\s*$/m).slice(1).join('---').trim();
  const html = marked.parse(body, { async: false }) as string;
  const others = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <section className="post-hero">
        <GridLayer />
        <div className="container post-hero-content">
          <Link to="/hoc" className="back-link">
            <ArrowLeft size={14} />
            Tất cả bài viết
          </Link>
          <div className="post-tags">
            {post.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <h1 className="post-hero-title">{post.title}</h1>
          <div className="post-meta">
            <span className="meta-item">
              <CalendarDays size={13} />
              {formatDate(post.date)}
            </span>
            <span className="meta-item">
              <Clock size={13} />
              {post.readingTime}
            </span>
          </div>
        </div>
      </section>

      <article className="section">
        <div className="container">
          <div className="post-body" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </article>

      {others.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">Đọc tiếp</h2>
            <div className="grid-cards">
              {others.map((p) => (
                <Link key={p.slug} to={`/hoc/${p.slug}`} className="card post-card">
                  <div className="post-tags">
                    {p.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                  <h3 className="post-title">{p.title}</h3>
                  <p className="post-excerpt">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
