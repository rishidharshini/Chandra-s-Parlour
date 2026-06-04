'use client';
import { useEffect, useRef } from 'react';

const categories = [
  {
    icon: '✂',
    title: 'Hair & Threading',
    color: 'rgba(123,44,191,0.07)',
    services: [
      { group: 'Threading', items: ['Eyebrow Threading', 'Upper Lip'] },
      { group: 'Hair Cuts', items: ['Front Hair Cut', 'Straight Cut', '"U" Cut', '"V" Cut', 'Step Cut', 'Feather Cut', 'Layer Cut'] },
      { group: 'Hair Treatments', items: ['Hair Treatment', 'Henna', 'Black Henna', 'Head Massage', 'Dandruff Treatment', 'Hair Regrowth Treatment'] },
    ],
  },
  {
    icon: '✦',
    title: 'Face & Skin',
    color: 'rgba(212,175,55,0.07)',
    services: [
      { group: 'Face Treatments', items: ['Pimples Treatment', 'Acne-Pimples Treatment', 'Open Pore Treatment', 'Hair Vanishing Treatment', 'Wrinkles Treatment', 'Warts Removal', 'Pigmentation Treatment'] },
      { group: 'Facials', items: ['Herbal Facial', 'Wine Facial', 'Fruit Facial', 'Spirulina Facial', 'Bridal Glow Facial', 'Golden Facial', 'Skin Whitening', 'Aroma Skin Brightening & Tightening', 'Hydra Facial', 'Skin Radiation Glow Facial', 'Korean Classic Facial'] },
    ],
  },
  {
    icon: '♛',
    title: 'Beauty & Makeup',
    color: 'rgba(255,111,181,0.07)',
    services: [
      { group: 'Body Care', items: ['Wax', 'Pedicure & Manicure', 'Nail Art'] },
      { group: 'Mehandi', items: ['Especially Mehandi'] },
      { group: 'Makeup', items: ['HD Makeup', 'Waterproof Makeup', 'Airbrush Makeup'] },
    ],
  },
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
      el.style.transitionDelay = `${i * 0.12}s`;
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

        <div className="row g-4 justify-content-center">
          {categories.map((cat, i) => (
            <div className="col-12 col-md-6 col-lg-4 fade-up" key={i}>
              <div
                style={{
                  borderRadius: '16px',
                  border: '1px solid rgba(212,175,55,0.25)',
                  background: '#fff',
                  overflow: 'hidden',
                  height: '100%',
                  boxShadow: '0 8px 32px rgba(123,44,191,0.07)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 16px 48px rgba(123,44,191,0.14)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(123,44,191,0.07)';
                }}
              >
                {/* Card header */}
                <div style={{
                  background: 'linear-gradient(135deg, #2E1065, #7B2CBF, #9D4EDD)',
                  padding: '24px 28px',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  {/* Subtle gold shimmer overlay */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(120deg, transparent 60%, rgba(212,175,55,0.18) 100%)',
                    pointerEvents: 'none',
                  }} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', position: 'relative' }}>
                    <span style={{
                      width: '48px', height: '48px', borderRadius: '50%',
                      background: 'rgba(212,175,55,0.2)',
                      border: '1.5px solid rgba(212,175,55,0.5)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.4rem', color: 'var(--gold)', flexShrink: 0,
                    }}>{cat.icon}</span>
                    <h4 style={{
                      fontFamily: 'var(--font-heading)', fontWeight: 600,
                      fontSize: '1.5rem', color: '#fff', margin: 0, lineHeight: 1.2,
                    }}>{cat.title}</h4>
                  </div>
                </div>

                {/* Gold top border accent */}
                <div style={{ height: '2px', background: 'linear-gradient(90deg, var(--gold), rgba(212,175,55,0.2))' }} />

                {/* Card body */}
                <div style={{
                  padding: '24px 28px',
                  background: `linear-gradient(160deg, #fff 60%, ${cat.color})`,
                  position: 'relative', overflow: 'hidden',
                }}>
                  {/* Glitter dots */}
                  {[{top:'8%',left:'88%'},{top:'25%',left:'94%'},{top:'55%',left:'90%'},{top:'75%',left:'85%'},{top:'40%',left:'96%'}].map((pos, d) => (
                    <div key={d} style={{
                      position: 'absolute', ...pos,
                      width: d % 2 === 0 ? '5px' : '3px',
                      height: d % 2 === 0 ? '5px' : '3px',
                      borderRadius: '50%',
                      background: 'var(--gold)', opacity: 0.3 + d * 0.08,
                      pointerEvents: 'none',
                    }} />
                  ))}
                  {/* Corner gold accent */}
                  <div style={{
                    position: 'absolute', bottom: 0, right: 0,
                    width: '60px', height: '60px',
                    background: 'radial-gradient(circle at bottom right, rgba(212,175,55,0.18), transparent 70%)',
                    pointerEvents: 'none',
                  }} />

                  {cat.services.map((group, j) => (
                    <div key={j} style={{ marginBottom: j < cat.services.length - 1 ? '18px' : 0 }}>
                      {/* Group label */}
                      <p style={{
                        fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 700,
                        fontSize: '0.95rem', letterSpacing: '1px',
                        background: 'linear-gradient(90deg, var(--gold), var(--violet))',
                        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        marginBottom: '10px',
                        display: 'flex', alignItems: 'center', gap: '8px',
                      }}>
                        <span style={{ display: 'inline-block', width: '18px', height: '1px', background: 'linear-gradient(90deg, var(--gold), var(--violet))', flexShrink: 0 }} />
                        {group.group}
                      </p>
                      {/* Items */}
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {group.items.map((item, k) => (
                          <li key={k} style={{
                            fontFamily: 'var(--font-heading)', fontStyle: 'italic',
                            fontSize: '1rem', fontWeight: 600,
                            color: 'var(--dark-violet)',
                            display: 'flex', alignItems: 'center', gap: '8px',
                          }}>
                            <span style={{
                              color: 'var(--gold)', fontSize: '0.45rem', flexShrink: 0,
                              filter: 'drop-shadow(0 0 2px rgba(212,175,55,0.7))',
                            }}>◆</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                      {j < cat.services.length - 1 && (
                        <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(212,175,55,0.4), transparent)', marginTop: '16px' }} />
                      )}
                    </div>
                  ))}
                </div>

                {/* Book button */}
                <div style={{ padding: '16px 28px', borderTop: '1px solid rgba(212,175,55,0.15)', background: '#fff' }}>
                  <a
                    href="#contact"
                    style={{
                      display: 'block', textAlign: 'center',
                      fontFamily: 'var(--font-body)', fontWeight: 700,
                      fontSize: '0.72rem', letterSpacing: '1.8px',
                      textTransform: 'uppercase', textDecoration: 'none',
                      color: 'var(--violet)', padding: '9px',
                      border: '1.5px solid rgba(123,44,191,0.3)',
                      borderRadius: '999px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'var(--violet)';
                      e.currentTarget.style.color = '#fff';
                      e.currentTarget.style.borderColor = 'var(--violet)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--violet)';
                      e.currentTarget.style.borderColor = 'rgba(123,44,191,0.3)';
                    }}
                  >
                    Book Now →
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
