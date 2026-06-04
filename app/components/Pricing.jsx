'use client';
import { useEffect, useRef } from 'react';

const plans = [
  {
    tier: 'Basic Beautician Class',
    items: [
      'Introduction to beauty & grooming',
      'Skin care basics & facial techniques',
      'Eyebrow threading & shaping',
      'Basic waxing & hair removal',
      'Manicure & pedicure fundamentals',
      'Certificate of completion',
    ],
    popular: false,
    premium: false,
  },
  {
    tier: 'Advance Class',
    items: [
      'Advanced facial & skin treatments',
      'Lash lift, tint & brow design',
      'HD & airbrush makeup techniques',
      'Nail art & nail extension training',
      'Bridal makeup & styling',
      'Certificate of completion',
    ],
    popular: true,
    premium: false,
  },
  {
    tier: 'Aroma Beautician Class',
    items: [
      'Introduction to aromatherapy',
      'Essential oils & their skin benefits',
      'Aroma facial & body treatments',
      'Relaxation & stress-relief techniques',
      'Aroma skin brightening & tightening',
      'Certificate of completion',
    ],
    popular: false,
    premium: true,
  },
];

export default function Pricing() {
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
    <section id="pricing" ref={ref} className="py-5 bg-white">
      <div className="container py-4">
        <div className="text-center mb-5 fade-up">
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            Beautician Courses
          </p>
          <h2 className="section-heading mb-3">Our Classes</h2>
          <hr className="gold-divider" />
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center align-items-stretch">
          {plans.map((plan, i) => (
            <div className="col fade-up" key={i}>
              <div className={`card price-card border-0 h-100 ${plan.popular ? 'popular' : ''}`} style={{ border: `${plan.popular ? '2px' : '1px'} solid var(--gold)` }}>
                {plan.premium && <div className="premium-band text-center">✦ Premium Experience ✦</div>}
                <div className="card-body p-4 d-flex flex-column">
                  {plan.popular && (
                    <div className="mb-3">
                      <span className="popular-badge">⭐ Most Popular</span>
                    </div>
                  )}
                  <h3 className="plan-name mb-3" style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontWeight: 700,
                    fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)',
                    background: 'linear-gradient(90deg, var(--violet), var(--gold))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    letterSpacing: '0.5px',
                    lineHeight: 1.2,
                  }}>{plan.tier}</h3>
                  <ul className="price-list flex-grow-1 mb-4">
                    {plan.items.map((item, j) => (
                      <li key={j}><span className="price-check">✓</span>{item}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="btn btn-gold w-100 py-2 rounded-pill">Enquire Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
