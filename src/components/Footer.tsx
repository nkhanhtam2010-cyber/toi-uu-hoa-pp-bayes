import { Link } from 'react-router-dom';
import { Mail, MapPin, Users } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-tagline">
          Nghiên cứu bền bỉ, học hỏi lâu dài.
        </p>

        <address className="contact-block">
          <h2 className="contact-title">Liên hệ</h2>
          <ul className="contact-list">
            <li>
              <Mail size={15} className="contact-icon" />
              <a href="mailto:nkhanhtam2010@gmail.com">nkhanhtam2010@gmail.com</a>
            </li>
            <li>
              <MapPin size={15} className="contact-icon" />
              <span>
                Trường Đại học Công nghệ Thông tin (UIT), Đại học Quốc gia TP.HCM, Vietnam
              </span>
            </li>
            <li>
              <Users size={15} className="contact-icon" />
              <span>Research Group: BioMed</span>
            </li>
          </ul>
        </address>

        <div className="footer-bottom">
          <Link to="/" className="footer-brand">AdaptiveBayes</Link>
          <span className="footer-note">Không gian nghiên cứu cá nhân — cập nhật liên tục.</span>
        </div>
      </div>
    </footer>
  );
}
