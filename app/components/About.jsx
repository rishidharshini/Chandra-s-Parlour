'use client';
import { useEffect, useRef } from 'react';

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up');
    if (!els) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.18 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="about-section py-5 position-relative overflow-hidden">
      <div className="about-frame about-frame-1" />
      <div className="about-frame about-frame-2" />

      <div className="container py-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-5 text-center fade-up">
            <div className="d-flex flex-column align-items-center gap-3">
              <div className="profile-ring" style={{ width: 'clamp(260px, 75vw, 420px)', height: 'clamp(260px, 75vw, 420px)' }}>
                <img
                  src="/logo.jpg"
                  alt="Chandra's Parlour"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%',
                  }}
                />
              </div>
              <span
                style={{
                  background: 'linear-gradient(90deg, #2E1065, #7B2CBF, #D4AF37, #7B2CBF, #2E1065)',
                  border: '1px solid rgba(212,175,55,0.5)',
                  borderRadius: '999px',
                  padding: '8px 24px',
                  fontFamily: 'var(--font-heading)',
                  fontStyle: 'italic',
                  letterSpacing: '1.5px',
                  fontSize: '1rem',
                  color: '#fff',
                  boxShadow: '0 4px 20px rgba(123,44,191,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
                }}
              >
                ✦ Expert Beauty Therapist ✦
              </span>
            </div>
          </div>

          <div className="col-lg-7 fade-up text-center text-lg-start" style={{ transitionDelay: '0.15s' }}>
            <p style={{ color: 'var(--gold)', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700, fontSize: '1.1rem', letterSpacing: '4px' }}>
              About Me
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700, color: 'var(--violet)', fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }} className="mb-3">
              Hi, I'm Your Beauty Expert
            </h2>
            <hr className="gold-divider ms-0" style={{ margin: '0 0 1.4rem' }} />
            <p className="font-body mb-4" style={{ color: 'rgba(45,45,45,0.82)', lineHeight: 1.85, fontSize: '1rem' }}>
              At Chandra's Parlour, beauty is crafted with passion and precision. I specialise in
              meticulous brow design, transformative lash lifts, and the delicate art of cosmetic
              tattooing — each treatment tailored to complement your unique features. My studio
              upholds the highest hygiene standards, using only premium products in a calm, serene
              setting. As a perfectionist at heart, I believe every detail matters — because when
              you look your best, you feel unstoppable.
            </p>
            <a href="#services" className="btn btn-outline-gold px-4 py-2 rounded-pill">
              Discover More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
