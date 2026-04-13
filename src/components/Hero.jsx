import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20, // -10 to 10
        y: (e.clientY / window.innerHeight - 0.5) * 20  // -10 to 10
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <div
          className="orb orb-1"
          style={{ transform: `translate(${mousePos.x * -2}px, ${mousePos.y * -2}px)` }}
        ></div>
        <div
          className="orb orb-2"
          style={{ transform: `translate(${mousePos.x * 1.5}px, ${mousePos.y * 1.5}px)` }}
        ></div>
        <div className="grid-overlay"></div>
      </div>
      <div className="container hero-content">
        <h1 className="hero-title">
          Society for Innovation at the Intersection of <br />
          <span className="text-gradient">Natural & Artificial Intelligence</span>
        </h1>
        <p className="hero-subtitle">
          Empowering students across all fields - from Life Sciences to Computer Science - to explore how AI can solve real-world problems.
        </p>
        <div className="hero-cta">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSeURXmetKTe2zEbwqPp2ZeT0xVNZ3IvxYpEK9hB6G7Oxeif8Q/viewform" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Join SIINAI</a>
          <a href="#about" className="btn btn-outline">Discover More</a>
        </div>
      </div>
      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
          padding-top: 80px;
        }
        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.4;
        }
        .orb-1 {
          width: 300px;
          height: 300px;
          background: var(--color-primary);
          top: 20%;
          left: 20%;
          animation: float 10s infinite ease-in-out;
        }
        .orb-2 {
          width: 400px;
          height: 400px;
          background: var(--color-accent);
          bottom: 10%;
          right: 10%;
          animation: float 12s infinite ease-in-out reverse;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -30px); }
        }
        .hero-title {
          font-size: 3rem;
          margin-bottom: 1.5rem;
          font-weight: 800;
          color: var(--color-text);
          letter-spacing: normal;
          text-transform: none;
        }
        .hero-title .text-gradient {
          display: block;
          font-size: 4rem;
          font-weight: 800;
          letter-spacing: -1px;
          line-height: 1.1;
          margin-top: 0.5rem;
          text-transform: none;
          /* Seamless gradient: White -> Cyan -> Purple -> White */
          background: linear-gradient(to right, #fff, var(--color-primary), var(--color-accent), #fff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 20px rgba(0, 240, 255, 0.3));
          animation: shine 6s linear infinite;
          background-size: 200% auto;
        }
        @keyframes shine {
          to {
            background-position: -200% center;
          }
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--color-text-muted);
          max-width: 700px;
          margin: 0 auto 3rem;
          line-height: 1.8;
        }
        @media (max-width: 768px) {
          .hero-title {
            font-size: 1.5rem;
          }
          .hero-title .text-gradient {
            font-size: 2.5rem;
            /* Simpler gradient for mobile - no animation for better performance */
            background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: none;
            background-size: 100% auto;
          }
          .orb {
            opacity: 0.2; /* Reduce opacity on mobile */
            filter: blur(60px); /* Reduce blur radius for performance */
          }
          .orb-1 {
            width: 200px;
            height: 200px;
            animation: none; /* Disable float animation on mobile */
          }
          .orb-2 {
            width: 250px;
            height: 250px;
            animation: none;
          }
        }
        .hero-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .btn-outline {
          color: var(--color-primary);
          border: 1px solid var(--color-primary);
          padding: 0.75rem 2rem;
          text-decoration: none;
          border-radius: 50px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-outline:hover {
          background: rgba(0, 240, 255, 0.1);
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.2);
        }
      `}</style>
    </section>
  );
};

export default Hero;
