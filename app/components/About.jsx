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
              <div className="profile-ring">CP</div>
              <span
                className="badge rounded-pill px-4 py-2"
                style={{ background: 'var(--violet)', border: '1px solid var(--gold)', fontFamily: 'var(--font-body)', fontWeight: 700, letterSpacing: '1.5px', fontSize: '0.78rem' }}
              >
                ✦ Expert Beauty Therapist ✦
              </span>
            </div>
          </div>

          <div className="col-lg-7 fade-up" style={{ transitionDelay: '0.15s' }}>
            <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
              About Me
            </p>
            <h2 className="font-display fst-italic fw-bold mb-3" style={{ color: 'var(--violet)', fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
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
