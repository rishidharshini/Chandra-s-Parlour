export default function Footer() {
  return (
    <footer className="footer-section py-5">
      <div className="container py-2">
        <div className="row g-4 mb-4">
          <div className="col-lg-4 col-md-6">
            <a href="#home" className="footer-logo d-block mb-2">Chandra's Parlour</a>
            <p className="font-body mb-0" style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem', lineHeight: 1.7 }}>
              A place of beauty, precision, and luxury — where every treatment is crafted just for you.
            </p>
          </div>

          <div className="col-lg-4 col-md-6 col-6">
            <p className="footer-heading">Quick Links</p>
            {['#about', '#services', '#products', '#gallery', '#pricing', '#contact'].map(href => (
              <a key={href} href={href} className="footer-link text-capitalize">
                {href.replace('#', '')}
              </a>
            ))}
          </div>

          <div className="col-lg-4 col-md-6 col-6">
            <p className="footer-heading">Follow Us</p>
            <div className="d-flex gap-3 flex-wrap">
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
            <p className="font-body mt-4 mb-0" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.82rem' }}>
              Book via DM or call us anytime during working hours.
            </p>
          </div>
        </div>

        <hr className="footer-divider my-0" />
        <p className="font-body text-center mb-0 pt-4" style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', letterSpacing: '0.5px' }}>
          © 2025 Chandra's Parlour – Velvet Bloom Beauty. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
