import { GridLayer, NetworkCanvas } from '../components/Background';
import { Reveal } from '../components/Reveal';
import {
  BookOpen,
  Globe,
  GraduationCap,
  MessageSquare,
  Rss,
  Users,
} from 'lucide-react';

const COMMUNITIES = [
  {
    icon: BookOpen,
    name: 'arXiv — stat.ML / cs.LG',
    desc: 'Nguồn preprint cập nhật liên tục về phương pháp Bayesian và thiết kế thí nghiệm.',
  },
  {
    icon: MessageSquare,
    name: 'Cộng đồng Bayesian|hỏi đáp học thuật',
    desc: 'Không gian trao đổi câu hỏi về suy luận Bayesian và thực hành thống kê ứng dụng.',
  },
  {
    icon: GraduationCap,
    name: 'Các khóa học mở (MOOCs)',
    desc: 'Các khóa về probabilistic ML, experimental design và causal inference từ đại học hàng đầu.',
  },
  {
    icon: Users,
    name: 'Nhóm nghiên cứu BioMed',
    desc: 'Môi trường làm việc nhóm gắn liền với hướng ứng dụng nghiên cứu sinh y.',
  },
  {
    icon: Globe,
    name: 'Hội thảo & workshop quốc tế',
    desc: 'AISTATS, NeurIPS, ICML — nơi các phương pháp mới về adaptive design được công bố.',
  },
  {
    icon: Rss,
    name: 'Blog & newsletter chuyên sâu',
    desc: 'Theo dõi các bài phân tích thực hành từ các nhóm nghiên cứu và kỹ sư thống kê.',
  },
];

export function CommunityPage() {
  return (
    <>
      <section className="page-hero">
        <GridLayer />
        <NetworkCanvas opacity={0.35} />
        <div className="container page-hero-content">
          <p className="eyebrow">Cộng đồng</p>
          <h1 className="page-title">Không gian học hỏi &amp; kết nối</h1>
          <p className="page-sub">
            Các nơi chốn phù hợp để theo dõi, trao đổi và học hỏi cùng những người quan tâm
            đến thống kê, thí nghiệm và khoa học dữ liệu.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-cards">
            {COMMUNITIES.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 80}>
                <article className="card community-card">
                  <div className="card-icon">
                    <c.icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
