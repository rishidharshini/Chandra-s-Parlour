'use client';
import { useEffect, useRef } from 'react';

const plans = [
  {
    tier: 'Basic',
    price: '$49',
    items: ['Brow shaping & mapping', 'Upper lip wax', 'Skin consultation', 'Aftercare guide', 'Follow-up advice'],
    popular: false,
    premium: false,
  },
  {
    tier: 'Popular',
    price: '$99',
    items: ['Lash lift & tint', 'Brow shaping', 'Hydrating mini facial', 'Rose lip treatment', 'Complimentary touch-up'],
    popular: true,
    premium: false,
  },
  {
    tier: 'Premium',
    price: '$189',
    items: ['Cosmetic brow design', 'Luxury full facial', 'Full manicure & nail art', 'Personal beauty plan', 'Priority booking'],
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
            Choose Your Edit
          </p>
          <h2 className="section-heading mb-3">Pricing Plans</h2>
          <hr className="gold-divider" />
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center align-items-center">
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
                  <h3 className="plan-name mb-1">{plan.tier}</h3>
                  <div className="price-amount mb-3">{plan.price}</div>
                  <ul className="price-list flex-grow-1 mb-4">
                    {plan.items.map((item, j) => (
                      <li key={j}><span className="price-check">✓</span>{item}</li>
                    ))}
                  </ul>
                  <a href="#contact" className="btn btn-gold w-100 py-2 rounded-pill">Book Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
