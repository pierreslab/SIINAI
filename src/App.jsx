import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Features from './components/Features';
import Team from './components/Team';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Background from './components/Background';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => observer.observe(el));

    return () => reveals.forEach(el => observer.unobserve(el));
  }, []);

  return (
    <div className="app">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Events />
        <Features />
        <Team />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
