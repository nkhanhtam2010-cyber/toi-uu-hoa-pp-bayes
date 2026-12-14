import { Link } from 'react-router-dom';
import { NetworkCanvas, OrbitRing, GridLayer } from '../components/Background';
import { Reveal } from '../components/Reveal';
import { ArrowRight, Atom, FlaskConical, LineChart, Telescope } from 'lucide-react';

const DIRECTIONS = [
  {
    icon: Atom,
    title: 'Bayesian Methods',
    desc: 'Biểu diễn và cập nhật bất định dưới dạng phân phối xác suất, thay vì ước lượng điểm cố định.',
  },
  {
    icon: LineChart,
    title: 'Adaptive Design',
    desc: 'Điều chỉnh quy trình thí nghiệm trong lúc chạy: phân bổ nguồn lực và quy tắc dừng dựa trên dữ liệu tích lũy.',
  },
  {
    icon: FlaskConical,
    title: 'AI for Science',
    desc: 'Dùng mô hình học máy làm surrogate, hỗ trợ suy luận và ra quyết định trong các quy trình nghiên cứu.',
  },
  {
    icon: Telescope,
    title: 'Ứng dụng khoa học',
    desc: 'Hướng tới các bài toán thực nghiệm trong nghiên cứu sinh y và các lĩnh vực chi phí thử nghiệm cao.',
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero">
        <GridLayer />
        <NetworkCanvas opacity={0.55} />
        <div className="hero-orbits" aria-hidden="true">
          <OrbitRing size={520} duration={60} />
          <OrbitRing size={760} duration={95} reverse />
          <OrbitRing size={1020} duration={130} />
        </div>

        <div className="container hero-content">
          <p className="eyebrow">Không gian nghiên cứu cá nhân</p>
          <h1 className="hero-title">
            Tối ưu thiết kế thí nghiệm thích ứng
            <br />
            theo phương pháp <span className="gradient-text">Bayesian</span>
          </h1>
          <p className="hero-sub">
            Giao thoa giữa phương pháp Bayesian, thiết kế thí nghiệm thích ứng và AI for
            science — hướng tới tối ưu hóa các quy trình nghiên cứu thực nghiệm.
          </p>
          <div className="hero-actions">
            <Link to="/hoc" className="btn btn-primary">
              Đọc các bài viết
              <ArrowRight size={16} />
            </Link>
            <Link to="/cong-dong" className="btn btn-ghost">
              Cộng đồng
            </Link>
          </div>
        </div>

        <div className="hero-scroll-hint" aria-hidden="true">
          <span />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Giới thiệu</p>
            <h2 className="section-title">Về hướng nghiên cứu</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose-lead">
              <p>
                Hướng nghiên cứu này tập trung vào một câu hỏi trung tâm: làm thế nào để thiết
                kế và vận hành thí nghiệm một cách hiệu quả khi dữ liệu chỉ có thể thu thập
                dần theo thời gian?
              </p>
              <p>
                Thay vì cố định toàn bộ quy trình từ trước, phương pháp Bayesian cho phép
                cập nhật niềm tin về tham số sau mỗi lượt dữ liệu, và dùng chính phân phối
                hậu nghiệm ấy để điều hướng quyết định tiếp theo — phân bổ thêm mẫu ở đâu,
                khi nào dừng, và khi nào đủ bằng chứng để kết luận.
              </p>
              <p>
                Đây là giai đoạn xây dựng nền tảng tri thức: hệ thống hóa cơ sở lý thuyết,
                chuẩn hóa ký hiệu, và dần hình thành cách tiếp cận riêng cho bài toán tối ưu
                thí nghiệm trong bối cảnh nghiên cứu thực nghiệm.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Định hướng nghiên cứu</p>
            <h2 className="section-title">Bốn trục giao thoa</h2>
          </Reveal>
          <div className="grid-cards">
            {DIRECTIONS.map((d, i) => (
              <Reveal key={d.title} delay={i * 90}>
                <article className="card direction-card">
                  <div className="card-icon">
                    <d.icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3>{d.title}</h3>
                  <p>{d.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="section-eyebrow">Tầm nhìn</p>
            <h2 className="section-title">Xây nền tảng, học lâu dài</h2>
          </Reveal>
          <Reveal delay={80}>
            <div className="prose-lead">
              <p>
                Mục tiêu trước mắt là xây dựng một nền tảng tri thức vững chắc: nắm chắc cơ
                sở xác suất và suy luận Bayesian, hiểu sâu các quy tắc thiết kế thí nghiệm
                thích ứng, và kết nối chúng với công cụ học máy hiện đại.
              </p>
              <p>
                Về lâu dài, hướng nghiên cứu hướng tới việc hình thành một khung thực hành
                có hệ thống cho tối ưu hóa thí nghiệm trong các lĩnh vực khoa học thực
                nghiệm — nơi mỗi quyết định phân bổ nguồn lực đều đáng giá.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
