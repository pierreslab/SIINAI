import React from 'react';

const Features = () => {
  const features = [
    {
      title: "Research Consultations",
      icon: "🔍",
      desc: "One-on-one mentorship on project ideas, methodology, datasets, and how to find supervisors."
    },
    {
      title: "Hands-On Workshops",
      icon: "💻",
      desc: "Practical sessions like The Data Lab: learn ML tools, Azure AI Studio, and run real tutorials."
    },
    {
      title: "Expert Speaker Series",
      icon: "🗣️",
      desc: "Hear from Dr. Brian Harrington, research librarians, and graduate researchers on research skills and AI applications."
    },
    {
      title: "Community & Collaboration",
      icon: "🤝",
      desc: "Join mixers, reading groups, and interdisciplinary events. Connect with peers and mentors."
    }
  ];

  return (
    <section id="features" className="section features" aria-labelledby="features-heading">
      <div className="container">
        <div className="section-header reveal">
          <h2 id="features-heading" className="section-title glow-text">What We Do</h2>
          <p className="section-subtitle">Our Programs & Offerings</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card reveal reveal-delay-1">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .section-subtitle {
          font-size: 1.2rem;
          color: var(--color-text-muted);
          max-width: 600px;
          margin: 0 auto;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        .feature-card {
          background: rgba(255, 255, 255, 0.02);
          padding: 2rem;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }
        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(112, 0, 255, 0.1));
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }
        .feature-card > * {
          position: relative;
          z-index: 1;
        }
        .feature-card:hover {
          transform: translateY(-10px);
          border-color: var(--color-primary);
          box-shadow: 0 10px 30px -10px rgba(0, 240, 255, 0.2);
        }
        .feature-card:hover::before {
          opacity: 1;
        }
        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }
        .feature-card h3 {
          margin-bottom: 1rem;
          font-size: 1.25rem;
        }
        .feature-card p {
          color: var(--color-text-muted);
          font-size: 0.95rem;
        }
      `}</style>
    </section>
  );
};

export default Features;
