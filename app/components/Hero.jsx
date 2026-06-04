'use client';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current?.querySelector('.fade-up');
    if (!el) return;
    const timer = setTimeout(() => el.classList.add('visible'), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      ref={ref}
      className="min-vh-100 d-flex align-items-center justify-content-center text-center position-relative overflow-hidden"
      style={{ background: 'var(--hero-gradient)', paddingTop: '80px' }}
    >
      <div className="hero-frame hero-frame-1" />
      <div className="hero-frame hero-frame-2" />
      <div className="hero-frame hero-frame-3" />
      <div className="hero-frame hero-frame-4" />
      <div className="hero-bloom" />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="fade-up">
          <p className="font-body text-uppercase mb-2" style={{ color: 'var(--gold)', letterSpacing: '4px', fontSize: '0.78rem', fontWeight: 700 }}>
            ✦ Luxury Beauty Studio ✦
          </p>
          <h1
            className="font-display fst-italic fw-bold text-white mb-3"
            style={{ fontSize: 'clamp(2.8rem, 7vw, 6.5rem)', lineHeight: 1, textShadow: '0 8px 32px rgba(46,16,101,0.35)' }}
          >
            Be the Best<br />Version of Yourself
          </h1>
          <p className="font-body text-white mb-4 mx-auto" style={{ opacity: 0.92, fontSize: 'clamp(1rem, 2vw, 1.25rem)', maxWidth: '520px', fontWeight: 400 }}>
            Luxury beauty treatments tailored just for you
          </p>
          <a href="#contact" className="btn btn-gold btn-lg px-5 py-3 rounded-pill">
            BOOK YOUR APPOINTMENT
          </a>
        </div>
      </div>
    </section>
  );
}
