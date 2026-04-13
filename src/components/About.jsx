import React from 'react';

const About = () => {
  return (
    <section id="about" className="section about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 id="about-heading" className="section-title">Who are we?</h2>
            <p className="lead">
              We're <span className="highlight">SIINAI</span> - a student-led club dedicated to democratizing undergraduate research at UTSC.
            </p>
            <p>
              Research shouldn't be restricted to top students or seniors. We believe <strong>any motivated student</strong> can enter the research ecosystem with the right guidance, community, and structure.
            </p>
            <p>
              Whether you're in first year or fifth year, studying biology or business, computer science or cognitive science - if you're curious about AI and research, SIINAI is your home.
            </p>
            <ul className="fields-list">
              <li>Life Sciences & Medicine</li>
              <li>Computer Science & AI</li>
              <li>Psychology & Neuroscience</li>
              <li>Economics & Social Sciences</li>
            </ul>
          </div>
          <div className="about-visual">
            <div className="card-stack">
              <div className="card card-1"></div>
              <div className="card card-2"></div>
              <div className="card card-3">
                <h3>Innovation</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .about {
          background: var(--color-bg-soft);
        }
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .section-title {
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
          color: var(--color-primary);
        }
        .lead {
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          font-weight: 500;
        }
        .highlight {
          color: var(--color-accent);
          font-weight: 700;
        }
        .fields-list {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-top: 2rem;
        }
        .fields-list li {
          position: relative;
          padding-left: 1.5rem;
          font-weight: 500;
        }
        .fields-list li::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--color-primary);
          font-size: 1.5rem;
          line-height: 1;
        }
        .card-stack {
          position: relative;
          height: 400px;
          width: 100%;
        }
        .card {
          position: absolute;
          width: 80%;
          height: 300px;
          border-radius: 20px;
          transition: all 0.3s ease;
        }
        .card-1 {
          background: var(--color-primary);
          top: 0;
          right: 0;
          opacity: 0.2;
          transform: rotate(10deg);
        }
        .card-2 {
          background: var(--color-accent);
          top: 20px;
          right: 20px;
          opacity: 0.3;
          transform: rotate(5deg);
        }
        .card-3 {
          background: linear-gradient(135deg, #1e293b, #0f172a);
          top: 40px;
          right: 40px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        }
        .card-3 h3 {
          font-size: 2rem;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.1);
        }
                @media (max-width: 768px) {
          .about-content {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }
          .fields-list {
            text-align: left;
            gap: 0.5rem;
          }
          .card-stack {
            display: none;
          }
          .section-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
