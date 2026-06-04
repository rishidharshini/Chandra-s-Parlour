'use client';
import { useEffect, useRef } from 'react';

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
      el.style.transitionDelay = `${i * 0.15}s`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={ref}
      style={{
        background: 'linear-gradient(160deg, #fdf6ff 0%, #fff9f0 50%, #f5f0ff 100%)',
        padding: '90px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative blobs */}
      <div style={{
        position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)',
        top: '-120px', left: '-100px', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(123,44,191,0.07) 0%, transparent 70%)',
        bottom: '-80px', right: '-80px', pointerEvents: 'none',
      }} />

      {/* Decorative corner lines */}
      <div style={{
        position: 'absolute', top: '40px', left: '40px',
        width: '80px', height: '80px',
        borderTop: '2px solid rgba(212,175,55,0.4)',
        borderLeft: '2px solid rgba(212,175,55,0.4)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '40px', right: '40px',
        width: '80px', height: '80px',
        borderBottom: '2px solid rgba(212,175,55,0.4)',
        borderRight: '2px solid rgba(212,175,55,0.4)',
        pointerEvents: 'none',
      }} />

      {/* Floating dots */}
      {[
        { top: '18%', left: '6%' }, { top: '72%', left: '4%' },
        { top: '30%', right: '5%' }, { top: '65%', right: '7%' },
        { top: '50%', left: '50%' },
      ].map((pos, i) => (
        <div key={i} style={{
          position: 'absolute', ...pos,
          width: '6px', height: '6px', borderRadius: '50%',
          background: 'var(--gold)', opacity: 0.35, pointerEvents: 'none',
        }} />
      ))}

      <div className="container" style={{ maxWidth: '1100px', position: 'relative', padding: '0 16px' }}>

        {/* Section header */}
        <div className="text-center mb-5 fade-up">
          <p style={{
            color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem',
            letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)',
            marginBottom: '10px',
          }}>
            Handcrafted For You
          </p>
          <h2 className="section-heading mb-3">Our Products</h2>
          <hr className="gold-divider" />
        </div>

        {/* Products grid */}
        <div className="row g-5 justify-content-center align-items-stretch">

          {/* Hair Oil */}
          <div className="col-12 col-md-6 fade-up">
            <div style={{ position: 'relative' }}>

              {/* Outer decorative ring */}
              <div style={{
                position: 'absolute', inset: '-14px',
                border: '1px dashed rgba(212,175,55,0.35)',
                borderRadius: '20px', pointerEvents: 'none',
              }} />

              {/* Card */}
              <div
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(212,175,55,0.3)',
                  boxShadow: '0 12px 40px rgba(123,44,191,0.1)',
                  background: '#fff',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 24px 60px rgba(123,44,191,0.18)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(123,44,191,0.1)';
                }}
              >
                {/* Top gold band */}
                <div style={{
                  height: '4px',
                  background: 'linear-gradient(90deg, var(--violet), var(--gold), var(--violet))',
                }} />

                {/* Image area */}
                <div style={{
                  background: 'linear-gradient(145deg, #f9f3ff, #fff8ee)',
                  padding: '50px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  minHeight: '340px',
                }}>
                  {/* Inner corner accents */}
                  <div style={{ position: 'absolute', top: '16px', left: '16px', width: '28px', height: '28px', borderTop: '2px solid rgba(212,175,55,0.5)', borderLeft: '2px solid rgba(212,175,55,0.5)' }} />
                  <div style={{ position: 'absolute', top: '16px', right: '16px', width: '28px', height: '28px', borderTop: '2px solid rgba(212,175,55,0.5)', borderRight: '2px solid rgba(212,175,55,0.5)' }} />
                  <div style={{ position: 'absolute', bottom: '16px', left: '16px', width: '28px', height: '28px', borderBottom: '2px solid rgba(212,175,55,0.5)', borderLeft: '2px solid rgba(212,175,55,0.5)' }} />
                  <div style={{ position: 'absolute', bottom: '16px', right: '16px', width: '28px', height: '28px', borderBottom: '2px solid rgba(212,175,55,0.5)', borderRight: '2px solid rgba(212,175,55,0.5)' }} />

                  {/* Glow behind image */}
                  <div style={{
                    position: 'absolute',
                    width: '200px', height: '200px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(123,44,191,0.12), transparent 70%)',
                    pointerEvents: 'none',
                  }} />

                  <img
                    src="/hairoil.png"
                    alt="Chandra's Hair Oil"
                    style={{
                      maxHeight: '260px',
                      maxWidth: '100%',
                      objectFit: 'contain',
                      position: 'relative',
                      zIndex: 1,
                      filter: 'drop-shadow(0 16px 32px rgba(123,44,191,0.2))',
                    }}
                  />
                </div>

                {/* Bottom info strip */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 24px',
                  borderTop: '1px solid rgba(212,175,55,0.2)',
                  background: '#fff',
                }}>
                  <div>
                    <p style={{ fontFamily: 'var(--font-heading)', color: 'var(--violet)', fontSize: '1.45rem', fontWeight: 600, margin: 0, lineHeight: 1.2 }}>Hair Oil</p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--gold)', letterSpacing: '2px', textTransform: 'uppercase', margin: 0, marginTop: '4px' }}>Chandra's</p>
                  </div>
                  <a
                    href="#contact"
                    style={{
                      fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.7rem',
                      letterSpacing: '1.5px', textTransform: 'uppercase',
                      color: '#fff', background: 'var(--gold)',
                      textDecoration: 'none', padding: '9px 20px',
                      borderRadius: '999px', transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 18px rgba(212,175,55,0.4)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Turmeric Powder */}
          <div className="col-12 col-md-6 fade-up">
            <div style={{ position: 'relative' }}>

              {/* Outer decorative ring */}
              <div style={{
                position: 'absolute', inset: '-14px',
                border: '1px dashed rgba(212,175,55,0.35)',
                borderRadius: '20px', pointerEvents: 'none',
              }} />

              {/* Card */}
              <div
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1.5px solid rgba(212,175,55,0.3)',
                  boxShadow: '0 12px 40px rgba(212,175,55,0.1)',
                  background: '#fff',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 24px 60px rgba(212,175,55,0.22)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(212,175,55,0.1)';
                }}
              >
                {/* Top gold band */}
                <div style={{
                  height: '4px',
                  background: 'linear-gradient(90deg, var(--gold), var(--violet), var(--gold))',
                }} />

                {/* Image area */}
                <div style={{
                  background: 'linear-gradient(145deg, #fffbee, #fff5e0)',
                  padding: '50px 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  minHeight: '340px',
                }}>
                  {/* Inner corner accents */}
                  <div style={{ position: 'absolute', top: '16px', left: '16px', width: '28px', height: '28px', borderTop: '2px solid rgba(212,175,55,0.5)', borderLeft: '2px solid rgba(212,175,55,0.5)' }} />
                  <div style={{ position: 'absolute', top: '16px', right: '16px', width: '28px', height: '28px', borderTop: '2px solid rgba(212,175,55,0.5)', borderRight: '2px solid rgba(212,175,55,0.5)' }} />
                  <div style={{ position: 'absolute', bottom: '16px', left: '16px', width: '28px', height: '28px', borderBottom: '2px solid rgba(212,175,55,0.5)', borderLeft: '2px solid rgba(212,175,55,0.5)' }} />
                  <div style={{ position: 'absolute', bottom: '16px', right: '16px', width: '28px', height: '28px', borderBottom: '2px solid rgba(212,175,55,0.5)', borderRight: '2px solid rgba(212,175,55,0.5)' }} />

                  {/* Glow behind image */}
                  <div style={{
                    position: 'absolute',
                    width: '200px', height: '200px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(212,175,55,0.18), transparent 70%)',
                    pointerEvents: 'none',
                  }} />

                  <img
                    src="/Turmerics.png"
                    alt="Face Turmeric Powder"
                    style={{
                      maxHeight: '260px',
                      maxWidth: '100%',
                      objectFit: 'contain',
                      position: 'relative',
                      zIndex: 1,
                      filter: 'drop-shadow(0 16px 32px rgba(212,175,55,0.3))',
                    }}
                  />
                </div>

                {/* Bottom info strip */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '18px 24px',
                  borderTop: '1px solid rgba(212,175,55,0.2)',
                  background: '#fff',
                }}>
                  <div>
                    <p style={{ fontFamily: 'var(--font-heading)', color: 'var(--violet)', fontSize: '1.45rem', fontWeight: 600, margin: 0, lineHeight: 1.2 }}>Turmeric Powder</p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.72rem', color: 'var(--gold)', letterSpacing: '2px', textTransform: 'uppercase', margin: 0, marginTop: '4px' }}>Face Care</p>
                  </div>
                  <a
                    href="#contact"
                    style={{
                      fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '0.7rem',
                      letterSpacing: '1.5px', textTransform: 'uppercase',
                      color: '#fff', background: 'var(--gold)',
                      textDecoration: 'none', padding: '9px 20px',
                      borderRadius: '999px', transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 18px rgba(212,175,55,0.4)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
