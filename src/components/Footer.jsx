import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>SIINAI UTSC</h3>
            <p>Empowering students at the intersection of Natural and Artificial Intelligence.</p>
          </div>

          <div className="footer-section">
            <h4>Join Us</h4>
            <p>Whether you want to explore AI, start research, or build a project... SIINAI is your home.</p>
            <ul className="contact-links" style={{ marginTop: '1rem' }}>
              <li>
                <a href="https://docs.google.com/forms/d/e/1FAIpQLSeURXmetKTe2zEbwqPp2ZeT0xVNZ3IvxYpEK9hB6G7Oxeif8Q/viewform" target="_blank" rel="noopener noreferrer" className="footer-link highlight">
                  <span className="icon">🚀</span> Become a Member
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/siinai_utsc/" target="_blank" rel="noopener noreferrer" className="footer-link">
                  <span className="icon">📸</span> Instagram
                </a>
              </li>
              <li>
                <a href="mailto:siinai.utsc@gmail.com" className="footer-link">
                  <span className="icon">✉️</span> siinai.utsc@gmail.com
                </a>
              </li>
              <li>
                <a href="https://linktr.ee/siinai.utsc" target="_blank" rel="noopener noreferrer" className="footer-link">
                  <span className="icon">🔗</span> Linktree
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Location</h4>
            <p>University of Toronto Scarborough</p>
            <p>Ontario, Canada</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} SIINAI UTSC. All rights reserved.</p>
        </div>
      </div>
      <style>{`
        .footer {
          background: var(--color-bg);
          padding: 4rem 0 2rem;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }
          .footer-section {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .contact-links {
            align-items: center;
            display: flex;
            flex-direction: column;
          }
        }
        .footer-section h3 {
          color: var(--color-primary);
          font-size: 1.5rem;
          margin-bottom: 1rem;
        }
        .footer-section h4 {
          color: var(--color-text);
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }
        .footer-section p, .footer-section a {
          color: var(--color-text-muted);
          font-size: 0.95rem;
          line-height: 1.8;
        }
        .footer-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-text-muted);
          transition: all 0.3s ease;
          padding: 0.25rem 0;
        }
        .footer-link:hover {
          color: var(--color-primary);
          transform: translateX(5px);
        }
        .footer-link.highlight {
          color: var(--color-primary);
          font-weight: 700;
        }
        .footer-link.highlight:hover {
          color: var(--color-accent);
        }
        .icon {
          font-size: 1.2rem;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 2rem;
          text-align: center;
        }
        .land-acknowledgement {
          max-width: 800px;
          margin: 0 auto 1.5rem;
          font-size: 0.85rem;
          color: var(--color-text-muted);
          opacity: 0.7;
        }
        .copyright {
          font-size: 0.85rem;
          color: var(--color-text-muted);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
