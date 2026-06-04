'use client';
import { useEffect, useRef } from 'react';

const serviceOptions = [
  'Eyebrow Threading & Shaping',
  'Lash Lift & Tint',
  'Cosmetic Tattooing – Brows',
  'Facials & Skin Care',
  'Waxing Services',
  'Nail Art & Manicure',
];

export default function Contact() {
  const ref = useRef(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up');
    if (!els) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We'll be in touch soon. ✨");
  };

  return (
    <section id="contact" ref={ref} className="contact-section py-5">
      <div className="container py-4">
        <div className="text-center mb-5 fade-up">
          <p style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
            Reserve Your Appointment
          </p>
          <h2 className="section-heading mb-3">Contact Us</h2>
          <hr className="gold-divider" />
        </div>

        <div className="row g-5 align-items-start">
          <div className="col-lg-7 fade-up">
            <div className="contact-form-card p-4 p-md-5">
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label d-block mb-1">Name</label>
                  <input type="text" className="form-control" placeholder="Your full name" required />
                </div>
                <div className="mb-3">
                  <label className="form-label d-block mb-1">Email</label>
                  <input type="email" className="form-control" placeholder="your@email.com" required />
                </div>
                <div className="mb-3">
                  <label className="form-label d-block mb-1">Phone</label>
                  <input type="tel" className="form-control" placeholder="+91 00000 00000" />
                </div>
                <div className="mb-3">
                  <label className="form-label d-block mb-1">Service</label>
                  <select className="form-select">
                    {serviceOptions.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="form-label d-block mb-1">Message</label>
                  <textarea className="form-control" rows={4} placeholder="Tell us about your appointment preferences..." required />
                </div>
                <button type="submit" className="btn btn-gold w-100 py-2 rounded-pill" style={{ fontSize: '0.9rem', letterSpacing: '2px' }}>
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-5 fade-up" style={{ transitionDelay: '0.15s' }}>
            <h3 className="font-display fst-italic fw-bold mb-3" style={{ color: 'var(--violet)', fontSize: '2rem' }}>
              Get In Touch
            </h3>
            <hr className="gold-divider ms-0" style={{ margin: '0 0 1.5rem' }} />
            <div className="d-flex flex-column gap-3 mb-4">
              {[
                { icon: 'bi-geo-alt-fill',   label: 'Address', value: '123 Lotus Avenue, Beauty District, Chennai 600001' },
                { icon: 'bi-telephone-fill', label: 'Phone',   value: '+91 98765 43210' },
                { icon: 'bi-clock-fill',     label: 'Hours',   value: 'Mon – Sat: 10:00 AM – 7:00 PM\nSunday: By Appointment' },
              ].map(item => (
                <div className="d-flex gap-3" key={item.label}>
                  <i className={`bi ${item.icon}`} style={{ color: 'var(--gold)', fontSize: '1.1rem', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <p className="contact-info-label mb-0">{item.label}</p>
                    <p className="font-body mb-0" style={{ fontSize: '0.9rem', color: 'rgba(45,45,45,0.8)', whiteSpace: 'pre-line' }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="footer-heading mb-3">Follow Us</p>
            <div className="d-flex gap-3">
              {[
                { icon: 'bi-instagram', href: 'https://www.instagram.com/', label: 'Instagram' },
                { icon: 'bi-facebook',  href: 'https://www.facebook.com/',  label: 'Facebook' },
                { icon: 'bi-tiktok',    href: 'https://www.tiktok.com/',    label: 'TikTok' },
              ].map(s => (
                <a key={s.label} href={s.href} className="social-btn-gold" aria-label={s.label} target="_blank" rel="noreferrer">
                  <i className={`bi ${s.icon}`} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
