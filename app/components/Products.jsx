'use client';
import { useEffect, useRef } from 'react';

const products = [
  { emoji: '✨', name: 'Lash Growth Serum', desc: 'Strengthens and lengthens lashes with a lightweight nightly treatment.',  price: '$29' },
  { emoji: '🎨', name: 'Brow Tint Kit',     desc: 'Salon-quality tinting essentials for perfectly defined, bold brows.',      price: '$19' },
  { emoji: '🌿', name: 'Glow Face Mask',    desc: 'A petal-soft mask that delivers dewy, supple and luminous skin.',          price: '$24' },
  { emoji: '💋', name: 'Rose Lip Butter',   desc: 'Deeply nourishing rose balm with a comfortable, satin-smooth finish.',     price: '$14' },
];

export default function Products() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up');
    if (!els) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.1}s`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="products" ref={ref} className="products-section py-5">
      <div className="container py-4">
        <div className="text-center mb-5 fade-up position-relative">
          <span className="sparkle" style={{ position: 'absolute', left: '30%', top: '-4px' }}>✦</span>
          <span className="sparkle" style={{ position: 'absolute', right: '30%', top: '8px' }}>✦</span>
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            Take the Glow Home
          </p>
          <h2 className="section-heading mb-3">Shop Our Products</h2>
          <hr className="gold-divider" />
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {products.map((p, i) => (
            <div className="col fade-up" key={i}>
              <div className="card h-100 border-0 shadow-sm product-card text-center p-1">
                <div className="card-body p-4 d-flex flex-column">
                  <div style={{ fontSize: '3.2rem', lineHeight: 1, marginBottom: '14px' }}>{p.emoji}</div>
                  <h5 className="card-title mb-1">{p.name}</h5>
                  <p className="card-text font-body mb-3" style={{ fontSize: '0.85rem', color: 'rgba(45,45,45,0.72)', lineHeight: 1.6 }}>
                    {p.desc}
                  </p>
                  <span className="price-badge mb-3">{p.price}</span>
                  <button className="btn btn-violet rounded-pill mt-auto font-body fw-bold" style={{ letterSpacing: '1px', fontSize: '0.82rem' }}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
