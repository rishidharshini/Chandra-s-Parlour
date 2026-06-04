'use client';
import { useEffect, useRef } from 'react';

const tiles = [
  { label: 'Brow Design', gradient: 'linear-gradient(135deg,#FF6FB5,#7B2CBF)' },
  { label: 'Lash Lift',   gradient: 'linear-gradient(135deg,#A855F7,#4D7CFE)' },
  { label: 'Facial Glow', gradient: 'linear-gradient(135deg,#FF6FB5,#A855F7)' },
  { label: 'Nail Art',    gradient: 'linear-gradient(135deg,#7B2CBF,#4D7CFE)' },
  { label: 'Waxing',      gradient: 'linear-gradient(135deg,#FF6FB5,#D4AF37)' },
  { label: 'Skin Care',   gradient: 'linear-gradient(135deg,#A855F7,#FF6FB5)' },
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
    <section id="gallery" ref={ref} className="gallery-section py-5">
      <div className="container py-4">
        <div className="text-center mb-5 fade-up">
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            Portfolio
          </p>
          <h2 className="section-heading mb-2">Our Work</h2>
          <hr className="gold-divider" />
        </div>

        <div className="row row-cols-2 row-cols-md-3 g-3">
          {tiles.map((tile, i) => (
            <div className="col fade-up" key={i}>
              <div className="gallery-tile" style={{ background: tile.gradient }}>
                <div className="gallery-tile-overlay">
                  <span className="gallery-label">{tile.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
