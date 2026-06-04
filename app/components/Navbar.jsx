'use client';
import { useEffect, useState } from 'react';

const links = [
  { label: 'Home',     href: '#home' },
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Pricing',  href: '#pricing' },
  { label: 'Contact',  href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]     = useState('home');
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = links.map(l => l.href.replace('#', ''));
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <nav
      id="mainNav"
      className={`navbar navbar-expand-lg fixed-top bg-white py-3 ${scrolled ? 'navbar-scrolled' : ''}`}
      style={{ borderBottom: '1.5px solid rgba(212,175,55,0.4)' }}
    >
      <div className="container">
        <a
          className="navbar-brand font-display fst-italic fw-bold"
          href="#home"
          style={{ color: 'var(--gold)', fontSize: '1.75rem', letterSpacing: '1px' }}
          onClick={close}
        >
          Chandra's Parlour
        </a>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle navigation"
          style={{ color: 'var(--violet)' }}
        >
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} style={{ fontSize: '1.5rem' }} />
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto gap-lg-1">
            {links.map(link => (
              <li className="nav-item" key={link.href}>
                <a
                  className={`nav-link nav-link-custom ${active === link.href.replace('#', '') ? 'active' : ''}`}
                  href={link.href}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
