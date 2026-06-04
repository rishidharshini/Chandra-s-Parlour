'use client';
import { useEffect, useRef } from 'react';

const images = [
  '/A10.jpeg',
  '/A11.jpeg',
  '/A4.jpeg',
  '/A5.jpeg',
  '/A6.jpeg',
  '/A7.jpeg',
];

export default function Gallery() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up');
    if (!els) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.07}s`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={ref} className="py-5" style={{
      background: 'linear-gradient(135deg, rgba(255,111,181,0.08), rgba(123,44,191,0.06))',
    }}>
      <div className="container-fluid px-4 py-4">

        <div className="text-center mb-5 fade-up">
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            Our Work
          </p>
          <h2 className="section-heading mb-2">Gallery</h2>
          <hr className="gold-divider" />
        </div>

        <div className="row row-cols-2 row-cols-md-3 g-3" style={{ maxWidth: '100%' }}>
          {images.map((src, i) => (
            <div className="col fade-up" key={i}>
              <div style={{
                position: 'relative',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1.5px solid rgba(212,175,55,0.3)',
                boxShadow: '0 8px 28px rgba(123,44,191,0.1)',
                aspectRatio: '3 / 4',
                cursor: 'pointer',
                background: 'linear-gradient(145deg, #f9f3ff, #fff8ee)',
              }}
                onMouseEnter={e => {
                  e.currentTarget.querySelector('img').style.transform = 'scale(1.07)';
                  e.currentTarget.querySelector('.overlay').style.opacity = '1';
                }}
                onMouseLeave={e => {
                  e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                  e.currentTarget.querySelector('.overlay').style.opacity = '0';
                }}
              >
                {/* Corner accents */}
                <div style={{ position: 'absolute', top: '10px', left: '10px', width: '20px', height: '20px', borderTop: '1.5px solid rgba(212,175,55,0.7)', borderLeft: '1.5px solid rgba(212,175,55,0.7)', zIndex: 2, pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', borderTop: '1.5px solid rgba(212,175,55,0.7)', borderRight: '1.5px solid rgba(212,175,55,0.7)', zIndex: 2, pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '20px', height: '20px', borderBottom: '1.5px solid rgba(212,175,55,0.7)', borderLeft: '1.5px solid rgba(212,175,55,0.7)', zIndex: 2, pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '20px', height: '20px', borderBottom: '1.5px solid rgba(212,175,55,0.7)', borderRight: '1.5px solid rgba(212,175,55,0.7)', zIndex: 2, pointerEvents: 'none' }} />

                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top center',
                    display: 'block',
                    transition: 'transform 0.4s ease',
                  }}
                />

                {/* Hover overlay */}
                <div className="overlay" style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(160deg, rgba(46,16,101,0.55), rgba(212,175,55,0.3))',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{
                    fontFamily: 'var(--font-display)', fontStyle: 'italic',
                    fontSize: '1.1rem', fontWeight: 700, color: '#fff',
                    letterSpacing: '1px',
                    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))',
                  }}>✦ View ✦</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
