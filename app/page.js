'use client';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  useEffect(() => {
    // Enhanced scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    // Observe all fade-up elements
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main style={{ position: 'relative', overflow: 'hidden' }}>
      <Navbar />
      <Hero />
      <div className="fade-up"><About /></div>
      <div className="fade-up"><Services /></div>
      <div className="fade-up"><Products /></div>
      <div className="fade-up"><Gallery /></div>
      <div className="fade-up"><Pricing /></div>
      <div className="fade-up"><Testimonials /></div>
      <div className="fade-up"><Contact /></div>
      <Footer />
    </main>
  );
}
