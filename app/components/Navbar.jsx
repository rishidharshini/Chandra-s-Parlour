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
      className="fixed-top"
      style={{
        background: '#fff',
        borderBottom: '1px solid rgba(212,175,55,0.35)',
        padding: scrolled ? '10px 0' : '15px 0',
        boxShadow: scrolled ? '0 2px 20px rgba(123,44,191,0.08)' : 'none',
        transition: 'padding 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      <div 
        className="d-flex align-items-center justify-content-between gap-3"
        style={{
          maxWidth: '1400px',
          width: '100%',
          margin: '0 auto',
          padding: '0 30px',
        }}
      >

        {/* Logo with image */}
        <a
          href="#home"
          onClick={close}
          className="d-flex align-items-center gap-2"
          style={{
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <img 
            src="/LOGO.png" 
            alt="Chandra's Parlour Logo"
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2.5px solid var(--gold)',
              boxShadow: '0 4px 16px rgba(212,175,55,0.3)'
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: 'clamp(1.2rem, 4vw, 1.8rem)',
              color: 'var(--violet)',
              letterSpacing: '0.5px',
              lineHeight: 1,
            }}
          >
            Chandra's Parlour
          </span>
        </a>

        {/* Desktop links */}
        <ul className="d-none d-lg-flex list-unstyled mb-0 align-items-center gap-0 flex-grow-1 justify-content-center">
          {links.map(({ label, href }) => {
            const isActive = active === href.replace('#', '');
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={close}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    letterSpacing: '0.3px',
                    color: isActive ? '#fff' : 'var(--violet)',
                    textDecoration: 'none',
                    padding: '5px 14px',
                    borderRadius: '999px',
                    background: isActive ? 'var(--violet)' : 'transparent',
                    transition: 'all 0.2s ease',
                    display: 'inline-block',
                  }}
                  onMouseEnter={e => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'var(--violet)';
                      e.currentTarget.style.background = 'rgba(123,44,191,0.08)';
                    }
                  }}
                  onMouseLeave={e => {
                    if (!isActive) {
                      e.currentTarget.style.color = 'var(--violet)';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Book Now CTA */}
        <a
          href="#contact"
          onClick={close}
          className="d-none d-lg-inline-block"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 700,
            fontSize: '0.72rem',
            letterSpacing: '1.8px',
            textTransform: 'uppercase',
            color: '#fff',
            background: 'var(--gold)',
            textDecoration: 'none',
            padding: '9px 20px',
            borderRadius: '999px',
            flexShrink: 0,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 6px 18px rgba(212,175,55,0.4)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          Book Now
        </a>

        {/* Hamburger */}
        <button
          className="d-lg-none border-0 p-1"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle navigation"
          style={{ background: 'transparent', color: 'var(--violet)', fontSize: '1.5rem', lineHeight: 1 }}
        >
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: '#fff',
          borderTop: '1px solid rgba(212,175,55,0.2)',
          padding: '10px 0 14px',
        }}>
          <div 
            className="d-flex flex-column gap-1"
            style={{
              maxWidth: '1400px',
              width: '100%',
              margin: '0 auto',
              padding: '0 30px',
            }}
          >
            {links.map(({ label, href }) => {
              const isActive = active === href.replace('#', '');
              return (
                <a
                  key={href}
                  href={href}
                  onClick={close}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    color: isActive ? '#fff' : 'var(--violet)',
                    background: isActive ? 'var(--violet)' : 'transparent',
                    textDecoration: 'none',
                    padding: '7px 14px',
                    borderRadius: '999px',
                    display: 'inline-block',
                  }}
                >
                  {label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={close}
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '0.72rem',
                letterSpacing: '1.8px',
                textTransform: 'uppercase',
                color: '#fff',
                background: 'var(--gold)',
                textDecoration: 'none',
                padding: '9px 20px',
                borderRadius: '999px',
                display: 'inline-block',
                marginTop: '6px',
              }}
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
