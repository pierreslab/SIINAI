
import React, { useState } from 'react';
import { teamData } from '../data/team';

const Team = () => {
  const [activeTab, setActiveTab] = React.useState('leadership');
  const teams = teamData;

  return (
    <section id="team" className="section team">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title glow-text">Executive Team 2025-2026</h2>
          <p className="section-subtitle">The minds behind SIINAI.</p>
        </div>

        {/* Team Tabs */}
        <div className="team-tabs">
          {Object.entries(teams).map(([key, team]) => (
            <button
              key={key}
              className={`tab-btn ${activeTab === key ? 'active' : ''}`}
              onClick={() => setActiveTab(key)}
            >
              {team.name}
            </button>
          ))}
        </div>

        {/* Active Team Display */}
        <div className="active-team-display" key={activeTab}>
          <div className="team-info">
            <h3>{teams[activeTab].name}</h3>
            <p>{teams[activeTab].description}</p>
          </div>

          <div className="members-carousel">
            {teams[activeTab].members.map((member, idx) => (
              <div key={idx} className="cyber-card">
                <div className="card-visual">
                  <img src={member.image} alt={member.name} loading="lazy" />
                  <div className="visual-overlay"></div>
                </div>
                <div className="card-content">
                  <h4 className="card-name">{member.name}</h4>
                  <h5 className="card-role">{member.role}</h5>
                  <div className="card-details">
                    <p><strong>Year:</strong> {member.year}</p>
                    <p><strong>Program:</strong> {member.program}</p>
                    <p className="research"><strong>Research:</strong> {member.research}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        .team {
          background: var(--color-bg-soft);
          padding-bottom: 6rem;
          overflow: hidden;
        }
        .section-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        /* Team Tabs */
        .team-tabs {
          display: flex;
          gap: 2.5rem;
          justify-content: center;
          margin-bottom: 3rem;
          flex-wrap: wrap;
          position: relative;
        }

        /* General Tab Styles */
        .tab-btn {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          padding: 0.75rem 0;
          position: relative;
          transition: color 0.2s ease, opacity 0.2s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-family: var(--font-accent);
          white-space: nowrap;
          opacity: 0.7;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
        }

        .tab-btn:hover {
          color: var(--color-text);
          opacity: 1;
        }

        .tab-btn.active {
          color: var(--color-primary);
          opacity: 1;
        }

        @media (max-width: 900px) {
          .team-tabs {
            flex-wrap: nowrap;
            overflow-x: auto;
            justify-content: flex-start;
            gap: 1rem;
            padding: 0.5rem 1rem 1.5rem; /* More bottom padding for scroll */
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none; /* Hide scrollbar Firefox */
            -ms-overflow-style: none; /* Hide scrollbar IE/Edge */
            mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          }

          .team-tabs::-webkit-scrollbar {
            display: none; /* Hide scrollbar Chrome/Safari */
          }

          .tab-btn {
            padding: 0.6rem 1.2rem;
            font-size: 0.9rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 50px;
            opacity: 0.7;
            white-space: nowrap;
          }

          .tab-btn.active {
            background: var(--color-primary);
            color: #000;
            border-color: var(--color-primary);
            opacity: 1;
            box-shadow: 0 0 15px var(--color-primary-glow);
          }

          /* Remove underline effect on mobile since we use pills */
          .tab-btn::after {
            display: none;
          }
        }
        
        /* Desktop underline effect */
        @media (min-width: 901px) {
          .tab-btn::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--color-primary);
            transition: width 0.2s ease;
            box-shadow: 0 0 10px var(--color-primary);
          }
          .tab-btn.active::after {
            width: 100%;
          }
        }

        
        /* Active Team Area */
        .active-team-display {
          opacity: 1;
          text-shadow: 0 0 15px rgba(0, 240, 255, 0.6);
        }
        
        .tab-btn.active::after {
          width: 100%;
        }

        /* Active Team Area */
        .active-team-display {
          animation: fadeIn 0.5s ease;
          max-width: 1200px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          padding: 3rem 1rem;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .team-info {
          text-align: center;
          margin-bottom: 2rem;
        }
        .team-info h3 {
          color: white;
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .team-info p {
          color: var(--color-text-muted);
        }

        /* Carousel */
        .members-carousel {
          display: flex;
          gap: 2rem;
          overflow-x: auto;
          padding: 1rem;
          scroll-snap-type: x mandatory;
          -webkit-overflow-scrolling: touch;
          justify-content: center;
          flex-wrap: wrap; /* Allow wrapping to fill space nicely */
        }
        .members-carousel::-webkit-scrollbar {
          height: 6px;
        }
        .members-carousel::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .members-carousel::-webkit-scrollbar-thumb {
          background: var(--color-primary);
          border-radius: 3px;
        }

        /* Cyber Card */
        .cyber-card {
          flex: 0 1 350px; /* Allow shrinking but base is wider */
          min-width: 300px;
          scroll-snap-align: center;
          background: rgba(10, 10, 20, 0.8);
          border: 1px solid rgba(0, 240, 255, 0.3);
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          backdrop-filter: blur(5px);
        }
        .cyber-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-primary);
          box-shadow: 0 0 25px rgba(0, 240, 255, 0.25);
        }

        .card-visual {
          height: 250px; /* Taller image area */
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(0, 240, 255, 0.1);
        }
        .card-visual img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          transition: transform 0.5s ease;
        }
        .cyber-card:hover .card-visual img {
          transform: scale(1.05);
        }
        .visual-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, transparent 60%, rgba(0, 0, 0, 0.8));
        }

        .card-content {
          padding: 1.5rem;
        }
        .card-name {
          color: white;
          font-size: 1.4rem;
          margin-bottom: 0.2rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        .card-role {
          color: var(--color-primary);
          font-family: var(--font-retro);
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }
        .card-details p {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          margin-bottom: 0.5rem;
          line-height: 1.5;
        }
        .card-details strong {
          color: var(--color-text);
        }
        .research {
          color: var(--color-accent)!important;
          margin-top: 0.8rem;
          font-weight: 500;
        }

        @media (max-width: 900px) {
          .team-tabs {
            flex-wrap: nowrap;
            overflow-x: auto;
            justify-content: flex-start;
            gap: 0.8rem; /* Slightly tighter gap */
            padding: 0.5rem 1rem 0.5rem; /* Reduced bottom padding */
            margin-bottom: 1rem; /* Reduced margin */
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
            mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          }

          .members-carousel {
            justify-content: flex-start;
            flex-wrap: nowrap; /* Force scroll on mobile */
            padding-left: 2rem; /* Start content slightly in */
            padding-right: 2rem;
            /* Fade mask to show scrollability */
            mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
            -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          }

          .tab-btn {
            flex-shrink: 0; /* Prevent tabs from squishing/overlapping text */
            padding: 0.6rem 1.2rem;
            font-size: 0.85rem; /* Slightly smaller text */
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 50px;
            opacity: 0.8;
            white-space: nowrap;
          }

          .team-info h3 {
            font-size: 1.5rem; /* Smaller header on mobile */
            line-height: 1.4; /* Better line height for wrapping */
            padding: 0 1rem; /* Prevent edge touching */
          }
          
          .card-name {
            font-size: 1.2rem;
            line-height: 1.3;
          }
        }
        @media(max-width: 768px) {
          .members-carousel {
            justify-content: flex-start;
            flex-wrap: nowrap; /* Force scroll on mobile */
          }
          .cyber-card {
            flex: 0 0 280px;
            min-width: 280px;
          }
          .active-team-display {
            padding: 0.5rem 0.5rem; /* Reduced padding */
            background: transparent;
            border: none;
          }
          .team-info {
            margin-bottom: 1rem; /* Reduced margin */
          }
        }
      `}</style>
    </section>
  );
};

export default Team;
