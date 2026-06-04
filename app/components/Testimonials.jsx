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
    <section id="testimonials" ref={ref} className="testimonials-section py-5">
      <div className="container py-4">
        <div className="text-center mb-5 fade-up">
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            Client Stories
          </p>
          <h2 className="section-heading mb-3">What Our Clients Say</h2>
          <hr className="gold-divider" />
        </div>

        <div className="fade-up" style={{ maxWidth: '720px', margin: '0 auto' }}>
          <div style={{ position: 'relative', minHeight: '260px' }}>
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
