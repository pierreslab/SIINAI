import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        <div className="navbar-brand">
          <img src="/assets/siinai-logo.png" alt="SIINAI" className="navbar-logo" />
        </div>

        <div className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#events" onClick={() => setMenuOpen(false)}>Events</a></li>
          <li><a href="#features" onClick={() => setMenuOpen(false)}>What We Do</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          <li><a href="https://docs.google.com/forms/d/e/1FAIpQLSeURXmetKTe2zEbwqPp2ZeT0xVNZ3IvxYpEK9hB6G7Oxeif8Q/viewform" target="_blank" rel="noopener noreferrer" className="btn-nav" onClick={() => setMenuOpen(false)}>Join SIINAI</a></li>
        </ul>
      </div>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          width: 100%;
          padding: 1rem 0;
          z-index: 10001; /* Above noise texture (9999) and everything else */
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          padding: 0.75rem 0;
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 20px rgba(0,0,0,0.4);
        }
        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .navbar-brand {
          display: flex;
          align-items: center;
          z-index: 1001;
        }
        .navbar-logo {
          height: 50px;
          width: auto;
        }
        
        /* Desktop Nav */
        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        .nav-links a {
          font-weight: 500;
          font-size: 0.95rem;
          opacity: 0.9;
          color: var(--color-text);
          transition: all 0.3s ease;
        }
        .nav-links a:hover {
          opacity: 1;
          color: var(--color-accent);
        }
        .btn-nav {
          background: var(--color-primary);
          color: var(--color-bg) !important;
          padding: 0.5rem 1.5rem;
          border-radius: 4px;
          font-weight: 700 !important;
          transition: all 0.3s ease;
        }
        .btn-nav:hover {
          background: var(--color-accent);
          transform: translateY(-2px);
          box-shadow: 0 0 15px var(--color-primary-glow);
        }

        /* Hamburger Menu */
        .hamburger {
          display: none;
          cursor: pointer;
          z-index: 1001;
        }
        .bar {
          display: block;
          width: 25px;
          height: 3px;
          margin: 5px auto;
          transition: all 0.3s ease-in-out;
          background-color: var(--color-text);
        }

        /* Mobile Styles */
        @media (max-width: 768px) {
          .hamburger {
            display: block;
          }
          .hamburger.active .bar:nth-child(2) {
            opacity: 0;
          }
          .hamburger.active .bar:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
          }
          .hamburger.active .bar:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
          }

          .nav-links {
            position: fixed;
            left: -100%;
            top: 0;
            flex-direction: column;
            background-color: rgba(5, 10, 20, 0.98);
            width: 100%;
            height: 100vh;
            justify-content: center;
            align-items: center;
            transition: 0.3s ease-in-out;
            gap: 2rem;
            gap: 2rem;
            backdrop-filter: blur(10px);
            z-index: 10000;
          }

          .nav-links.active {
            left: 0;
          }

          .nav-links a {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
