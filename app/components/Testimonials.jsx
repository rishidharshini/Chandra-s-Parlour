'use client';
import { useEffect, useRef, useState } from 'react';

const testimonials = [
  { text: 'Every appointment feels calm, precise, and genuinely luxurious. My brows have never looked this balanced or beautiful.', name: 'Sarah M.' },
  { text: 'The lash lift was flawless and the hygiene standards were excellent. I left feeling completely renewed and radiant.',       name: 'Priya R.' },
  { text: "Beautiful service, soft hands, and a perfect eye for detail. Chandra's Parlour is my favourite monthly treat.",           name: 'Anika S.' },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 4000);
    return () => clearInterval(timer);
  }, []);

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
    <section id="testimonials" ref={ref} className="testimonials-section py-5" style={{ position: 'relative', overflow: 'hidden' }}>

      {/* Background blobs */}
      <div style={{ position: 'absolute', width: '420px', height: '420px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,175,55,0.1) 0%, transparent 70%)', top: '-80px', left: '-100px', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: '360px', height: '360px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(123,44,191,0.1) 0%, transparent 70%)', bottom: '-60px', right: '-80px', pointerEvents: 'none' }} />

      {/* Corner accents */}
      <div style={{ position: 'absolute', top: '30px', left: '30px', width: '60px', height: '60px', borderTop: '1.5px solid rgba(212,175,55,0.5)', borderLeft: '1.5px solid rgba(212,175,55,0.5)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '30px', right: '30px', width: '60px', height: '60px', borderTop: '1.5px solid rgba(212,175,55,0.5)', borderRight: '1.5px solid rgba(212,175,55,0.5)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '30px', left: '30px', width: '60px', height: '60px', borderBottom: '1.5px solid rgba(212,175,55,0.5)', borderLeft: '1.5px solid rgba(212,175,55,0.5)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '30px', right: '30px', width: '60px', height: '60px', borderBottom: '1.5px solid rgba(212,175,55,0.5)', borderRight: '1.5px solid rgba(212,175,55,0.5)', pointerEvents: 'none' }} />

      {/* Floating sparkles */}
      <div style={{ position: 'absolute', top: '18%', left: '6%', color: 'var(--gold)', fontSize: '1rem', opacity: 0.5, animation: 'sparkle 2.5s ease-in-out infinite', pointerEvents: 'none' }}>✦</div>
      <div style={{ position: 'absolute', top: '55%', left: '3%', color: 'var(--gold)', fontSize: '0.7rem', opacity: 0.4, animation: 'sparkle 3s ease-in-out infinite 0.8s', pointerEvents: 'none' }}>✧</div>
      <div style={{ position: 'absolute', top: '22%', right: '5%', color: 'var(--gold)', fontSize: '0.85rem', opacity: 0.45, animation: 'sparkle 2s ease-in-out infinite 1.2s', pointerEvents: 'none' }}>✦</div>
      <div style={{ position: 'absolute', top: '65%', right: '4%', color: 'var(--violet)', fontSize: '0.7rem', opacity: 0.35, animation: 'sparkle 3.5s ease-in-out infinite 0.4s', pointerEvents: 'none' }}>✧</div>

      {/* Thin vertical lines */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: '10%', width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.15), transparent)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, bottom: 0, right: '10%', width: '1px', background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.15), transparent)', pointerEvents: 'none' }} />
      <div className="container py-4" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center mb-5 fade-up">
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            Client Stories
          </p>
          <h2 className="section-heading mb-3">What Our Clients Say</h2>
          <hr className="gold-divider" />
        </div>

        <div className="fade-up" style={{ maxWidth: '720px', margin: '0 auto', position: 'relative' }}>
          {/* Glow ring behind card */}
          <div style={{ position: 'absolute', inset: '-2px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(212,175,55,0.35), rgba(123,44,191,0.2), rgba(212,175,55,0.35))', zIndex: 0, pointerEvents: 'none' }} />
          <div style={{ position: 'relative', minHeight: '260px', zIndex: 1 }}>
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="testimonial-card card border-0 shadow p-4 p-md-5 text-center"
                style={{
                  position: i === 0 ? 'relative' : 'absolute',
                  inset: 0,
                  opacity: i === current ? 1 : 0,
                  transform: i === current ? 'translateY(0)' : 'translateY(12px)',
                  transition: 'opacity 0.55s ease, transform 0.55s ease',
                  pointerEvents: i === current ? 'auto' : 'none',
                }}
              >
                <span className="quote-mark">❝</span>
                <p className="testimonial-text my-3">"{t.text}"</p>
                <p className="testimonial-name mt-3 mb-1">{t.name}</p>
                <div className="testimonial-stars">★★★★★</div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
