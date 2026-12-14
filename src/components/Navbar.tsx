import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Giới thiệu' },
  { to: '/hoc', label: 'Học' },
  { to: '/cong-dong', label: 'Cộng đồng' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Trang chủ">
          <span className="brand-icon">
            <Activity size={17} strokeWidth={2.2} />
          </span>
          <span className="brand-text">
            Adaptive<span className="brand-accent">Bayes</span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`bar ${open ? 'x1' : ''}`} />
          <span className={`bar ${open ? 'x2' : ''}`} />
          <span className={`bar ${open ? 'x3' : ''}`} />
        </button>
      </div>

      <nav className={`nav-mobile ${open ? 'open' : ''}`} aria-label="Điều hướng di động">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
