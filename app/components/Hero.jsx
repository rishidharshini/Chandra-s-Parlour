'use client';

export default function Hero() {
  return (
    <section
      id="home"
      className="position-relative overflow-hidden"
      style={{ background: '#FDFAF7', paddingTop: '82px' }}
    >
      {/* Decorative blobs */}
      <div className="hero-blob-1" />
      <div className="hero-blob-2" />
      <div className="hero-line hero-line-left" />
      <div className="hero-line hero-line-right" />
      <div className="sparkle-1">✦</div>
      <div className="sparkle-2">✧</div>
      <div className="sparkle-3">✦</div>

      <div className="container position-relative" style={{ zIndex: 2, paddingTop: '48px', paddingBottom: '48px' }}>
        <div className="row align-items-center g-5">

          {/* Left — text */}
          <div className="col-12 col-lg-6" style={{ paddingLeft: 'clamp(16px, 10vw, 140px)', paddingRight: 'clamp(16px, 5vw, 60px)' }}>
            <div className="hero-text-block">

              <p className="hero-eyebrow">
                Chandra's Parlour &nbsp;·&nbsp; Est. 2018
              </p>

              <h1 className="hero-title">
                Beauty,<br />
                <span style={{ color: 'var(--violet)', fontWeight: 400 }}>refined</span><br />
                for you.
              </h1>

              <p className="hero-sub">
                Precision brow design, lash lifts, cosmetic tattooing
                and skin rituals — crafted with care in a calm, hygienic studio.
              </p>

              <div className="hero-cta-row">
                <a
                  href="#contact"
                  className="hero-btn-primary"
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--violet)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#2a1a3e'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  Book Appointment <span style={{ color: 'var(--gold)' }}>→</span>
                </a>
                <a href="#services" className="hero-btn-secondary">
                  Our Services
                </a>
              </div>

              <div className="hero-trust-row">
                {[['500+', 'Happy Clients'], ['5★', 'Google Rating'], ['6+', 'Years Experience']].map(([num, label]) => (
                  <div key={label} className="trust-signal">
                    <div className="trust-number">{num}</div>
                    <div className="trust-label">{label}</div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Right — visual (desktop only) */}
          <div className="col-lg-6 d-none d-lg-flex justify-content-center" style={{ paddingRight: 'clamp(16px, 10vw, 140px)', paddingLeft: 'clamp(16px, 5vw, 60px)' }}>
            <div className="hero-visual-wrap">
              <div className="hero-photo-main">
                <img
                  src="/LOGO.png"
                  alt="Chandra's Parlour"
                  style={{ width: '72%', height: '72%', objectFit: 'contain', filter: 'drop-shadow(0 12px 36px rgba(123,44,191,0.22))' }}
                />
              </div>
              <div className="hero-accent-card">
                <span style={{ fontSize: '1.4rem' }}>✦</span>
                <p style={{ fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontSize: '1rem', color: 'var(--violet)', margin: 0, lineHeight: 1.3 }}>
                  Expert Beauty<br />Therapist
                </p>
              </div>
              <div className="hero-corner-tl" />
              <div className="hero-corner-br" />
            </div>
          </div>

        </div>
      </div>

      {/* Services strip */}
      <div className="hero-strip">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {['Brow Design', 'Lash Lift & Tint', 'Skin Rituals', 'Nail Art', 'Cosmetic Tattooing', 'Hair Care'].map(s => (
              <span key={s} className="hero-strip-item">
                <span style={{ color: 'var(--gold)', fontSize: '0.55rem' }}>✦</span>{s}
              </span>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
