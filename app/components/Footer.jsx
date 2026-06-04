export default function Footer() {
  return (
    <footer className="footer-section py-5" style={{ background: 'linear-gradient(135deg, #1a0a3e 0%, #2E1065 40%, #4a1080 70%, #2E1065 100%)', borderTop: '2px solid rgba(212,175,55,0.4)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(160,60,220,0.18) 0%, transparent 70%)', top: '-100px', left: '-80px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%)', bottom: '-60px', right: '-60px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--gold), rgba(160,60,220,0.8), var(--gold), transparent)', pointerEvents: 'none' }} />

      <div className="container py-2" style={{ position: 'relative', zIndex: 1 }}>
        <div className="row g-4 mb-4" style={{ rowGap: '2rem' }}>

          {/* Brand */}
          <div className="col-lg-3 col-sm-6">
            <a href="#home" className="d-flex align-items-center gap-2 mb-3" style={{ textDecoration: 'none' }}>
              <img
                src="/logo.jpg"
                alt="Chandra's Parlour Logo"
                style={{ width: '45px', height: '45px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gold)', boxShadow: '0 2px 12px rgba(212,175,55,0.3)' }}
              />
              <span className="footer-logo">Chandra's Parlour</span>
            </a>
            <p className="font-body mb-3" style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem', lineHeight: 1.7 }}>
              A place of beauty, precision, and luxury — where every treatment is crafted just for you.
            </p>
            <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: 'var(--gold)', fontSize: '0.95rem', marginBottom: 0 }}>
              ✦ Est. 2018 · Chandra's Parlour
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-sm-6">
            <p className="footer-heading">Quick Links</p>
            {[
              { href: '#home',        label: 'Home' },
              { href: '#about',       label: 'About' },
              { href: '#services',    label: 'Services' },
              { href: '#products',    label: 'Products' },
              { href: '#gallery',     label: 'Gallery' },
              { href: '#pricing',     label: 'Our Classes' },
              { href: '#contact',     label: 'Contact' },
            ].map(({ href, label }) => (
              <a key={href} href={href} className="footer-link">
                <span style={{ color: 'var(--gold)', fontSize: '0.45rem', marginRight: '8px' }}>◆</span>{label}
              </a>
            ))}
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-sm-6">
            <p className="footer-heading">Contact Us</p>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex gap-3">
                <i className="bi bi-geo-alt-fill" style={{ color: 'var(--gold)', fontSize: '1rem', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>Address</p>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 0 }}>
                    Sarathas Complex, P.C.Patti,<br />Theni - 625531
                  </p>
                </div>
              </div>
              <div className="d-flex gap-3">
                <i className="bi bi-telephone-fill" style={{ color: 'var(--gold)', fontSize: '1rem', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>Phone</p>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)', fontSize: '0.88rem', marginBottom: 0 }}>+91 96881 33016</p>
                </div>
              </div>
              <div className="d-flex gap-3">
                <i className="bi bi-clock-fill" style={{ color: 'var(--gold)', fontSize: '1rem', marginTop: '3px', flexShrink: 0 }} />
                <div>
                  <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '2px' }}>Hours</p>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'var(--font-body)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 0 }}>
                    Mon – Sat: 10:00 AM – 8:00 PM<br />Sunday to Saturday
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Follow Us */}
          <div className="col-lg-3 col-sm-6">
            <p className="footer-heading">Follow Us</p>
            <div className="d-flex gap-3 flex-wrap mb-4">
              {[
                { icon: 'bi-instagram', href: 'https://www.instagram.com/', label: 'Instagram' },
                { icon: 'bi-facebook',  href: 'https://www.facebook.com/',  label: 'Facebook' },
                { icon: 'bi-tiktok',    href: 'https://www.tiktok.com/',    label: 'TikTok' },
              ].map(s => (
                <a key={s.label} href={s.href} className="social-btn-gold" aria-label={s.label} target="_blank" rel="noreferrer">
                  <i className={`bi ${s.icon}`} />
                </a>
              ))}
            </div>
            <p className="footer-heading mt-2">Our Classes</p>
            {['Basic Beautician Class', 'Advance Class', 'Aroma Beautician Class'].map(c => (
              <a key={c} href="#pricing" className="footer-link">
                <span style={{ color: 'var(--gold)', fontSize: '0.45rem', marginRight: '8px' }}>◆</span>{c}
              </a>
            ))}
          </div>

        </div>

        <hr style={{ border: 'none', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5), rgba(160,60,220,0.4), rgba(212,175,55,0.5), transparent)', opacity: 1, margin: 0 }} />
        <p className="font-body text-center mb-0 pt-4" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', letterSpacing: '0.5px' }}>
          © 2025 Chandra's Parlour. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
