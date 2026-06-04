'use client';
import { useEffect, useRef } from 'react';

const services = [
  { icon: 'bi-eyeglasses',  title: 'Eyebrow Threading & Shaping', desc: 'Precision brow mapping and clean shaping for a polished, lifted frame that enhances your natural beauty.' },
  { icon: 'bi-eye',         title: 'Lash Lift & Tint',            desc: 'A soft curl and deep tint that opens your eyes beautifully — no extensions, just naturally stunning lashes.' },
  { icon: 'bi-pencil-fill', title: 'Cosmetic Tattooing – Brows',  desc: 'Feathered brow artistry designed around your face shape and skin tone for effortless, wake-up-ready brows.' },
  { icon: 'bi-flower1',     title: 'Facials & Skin Care',         desc: 'Hydrating, calming and glow-focused rituals tailored to your skin type for a luminous, refreshed complexion.' },
  { icon: 'bi-stars',       title: 'Waxing Services',             desc: 'Comfort-led waxing treatments with careful hygiene protocols and long-lasting smooth results every time.' },
  { icon: 'bi-palette2',    title: 'Nail Art & Manicure',         desc: 'Elegant manicures, soft colour stories and subtle statement nail art for polished, beautiful hands.' },
];

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up');
    if (!els) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.08}s`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={ref} className="py-5" style={{ background: 'var(--ivory)' }}>
      <div className="container py-4">
        <div className="text-center mb-5 fade-up">
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            What We Offer
          </p>
          <h2 className="section-heading mb-3">Our Services</h2>
          <hr className="gold-divider" />
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {services.map((s, i) => (
            <div className="col fade-up" key={i}>
              <div className="card h-100 border-0 shadow-sm service-card p-1">
                <div className="card-body p-4">
                  <i className={`bi ${s.icon} service-icon mb-3 d-block`} />
                  <h5 className="card-title mb-2">{s.title}</h5>
                  <p className="card-text font-body mb-3" style={{ fontSize: '0.9rem', color: 'rgba(45,45,45,0.75)', lineHeight: 1.7 }}>
                    {s.desc}
                  </p>
                  <a href="#contact" className="service-learn">Learn More →</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
