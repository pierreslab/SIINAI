import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { eventsData } from '../data/events';

const Events = () => {
  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [expandedImage, setExpandedImage] = useState(null);
  const [filter, setFilter] = useState('upcoming');

  // Filter events based on date
  const filteredEvents = eventsData.filter(event => {
    // Parse the ISO date string (YYYY-MM-DD) as a local date
    const [year, month, day] = event.isoDate.split('-').map(Number);
    const eventDate = new Date(year, month - 1, day); // Month is 0-indexed

    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time part for accurate date comparison

    if (filter === 'upcoming') {
      return eventDate >= today;
    } else {
      return eventDate < today;
    }
  });

  // Auto-switch to 'past' if no upcoming events on mount
  React.useEffect(() => {
    const upcomingEvents = eventsData.filter(event => {
      const [year, month, day] = event.isoDate.split('-').map(Number);
      const eventDate = new Date(year, month - 1, day);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return eventDate >= today;
    });

    if (upcomingEvents.length === 0) {
      setFilter('past');
    }
  }, []);

  // If no events match the filter, we might want to show a message or handle it gracefully.
  // For now, we'll just default to the first available event if the active index is out of bounds.
  // However, since we're filtering, the index refers to the filtered array.

  // Reset active index when filter changes if it's out of bounds, 
  // but better to just reset to 0 whenever filter changes.
  React.useEffect(() => {
    setActiveEventIndex(0);
    setActiveImageIndex(0);
  }, [filter]);

  const activeEvent = filteredEvents[activeEventIndex];
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleEventChange = (index) => {
    if (index === activeEventIndex) return; // Prevent reloading if clicking the same event
    setActiveEventIndex(index);
    setActiveImageIndex(0); // Reset image when switching events
    setImageLoaded(false);
  };

  const nextImage = () => {
    if (activeEvent.images && activeEvent.images.length > 0) {
      const newIndex = (activeImageIndex + 1) % activeEvent.images.length;
      setActiveImageIndex(newIndex);
      setImageLoaded(false);
      if (expandedImage) {
        setExpandedImage(activeEvent.images[newIndex]);
      }
    }
  };

  const prevImage = () => {
    if (activeEvent.images && activeEvent.images.length > 0) {
      const newIndex = (activeImageIndex - 1 + activeEvent.images.length) % activeEvent.images.length;
      setActiveImageIndex(newIndex);
      setImageLoaded(false);
      if (expandedImage) {
        setExpandedImage(activeEvent.images[newIndex]);
      }
    }
  };

  // Preload next image
  React.useEffect(() => {
    if (activeEvent && activeEvent.images && activeEvent.images.length > 1) {
      const nextIndex = (activeImageIndex + 1) % activeEvent.images.length;
      const img = new Image();
      img.src = activeEvent.images[nextIndex];
    }
  }, [activeEvent, activeImageIndex]);

  const openImageModal = (imageSrc) => {
    setExpandedImage(imageSrc);
  };

  const closeImageModal = () => {
    setExpandedImage(null);
  };

  // Close modal on Escape key and navigate with arrow keys
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (!expandedImage) return;

      if (e.key === 'Escape') {
        closeImageModal();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevImage();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedImage, activeImageIndex]);

  return (
    <section id="events" className="section events">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title glow-text">Events</h2>
          <p className="section-subtitle">Where ideas take flight. Select an event to view details.</p>
        </div>

        {/* Filter Toggle */}
        <div className="filter-toggle">
          <button
            className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => setFilter('upcoming')}
          >
            UPCOMING
          </button>
          <button
            className={`filter-btn ${filter === 'past' ? 'active' : ''}`}
            onClick={() => setFilter('past')}
          >
            PAST
          </button>
        </div>

        <div className="events-tabs">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event, index) => (
              <button
                key={event.id}
                className={`event-tab ${index === activeEventIndex ? 'active' : ''}`}
                onClick={() => handleEventChange(index)}
              >
                {event.title}
              </button>
            ))
          ) : (
            <p className="no-events-msg">No {filter} events found.</p>
          )}
        </div>

        {activeEvent ? (
          <div className="active-event-display">
            <div className="event-details-panel">
              <h3 className="glitch-text" data-text={activeEvent.title}>{activeEvent.title}</h3>
              <div className="event-meta">
                <div className="meta-item">
                  <span className="meta-label">DATE</span>
                  <span className="meta-value">{activeEvent.date}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">TIME</span>
                  <span className="meta-value">{activeEvent.time}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">LOCATION</span>
                  <span className="meta-value">{activeEvent.location}</span>
                </div>
              </div>
              <p className="terminal-text">
                &gt; INITIALIZING EVENT PROTOCOLS...<br />
                &gt; DATA STREAM: <span className="blink">ACTIVE</span>
              </p>
              <p className="event-desc">{activeEvent.description}</p>

              {activeEvent.highlights && (
                <ul className="event-highlights">
                  {activeEvent.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="event-visual-panel">
              <div className="visual-header">
                <span className="visual-label">VISUAL_LOGS //</span>
                <div className="visual-line"></div>
              </div>

              {activeEvent.images && activeEvent.images.length > 0 ? (
                <div className="carousel-container">
                  <div className="carousel-wrapper">
                    {!imageLoaded && (
                      <div className="image-loader">
                        <div className="loader-spinner"></div>
                      </div>
                    )}
                    <img
                      src={activeEvent.images[activeImageIndex]}
                      alt={`${activeEvent.title} visual ${activeImageIndex + 1}`}
                      className={`carousel-image ${imageLoaded ? 'loaded' : ''}`}
                      onClick={() => openImageModal(activeEvent.images[activeImageIndex])}
                      style={{ cursor: 'pointer' }}
                      loading="lazy"
                      decoding="async"
                      onLoad={() => setImageLoaded(true)}
                    />

                    {activeEvent.images.length > 1 && (
                      <>
                        <button className="carousel-control prev" onClick={prevImage} aria-label="Previous image">&lt;</button>
                        <button className="carousel-control next" onClick={nextImage} aria-label="Next image">&gt;</button>

                        <div className="carousel-indicators">
                          {activeEvent.images.map((_, idx) => (
                            <button
                              key={idx}
                              className={`indicator ${idx === activeImageIndex ? 'active' : ''}`}
                              onClick={() => setActiveImageIndex(idx)}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  {/* Scanline overlay */}
                  <div className="scanline-overlay"></div>
                </div>
              ) : (
                <div className="event-card-placeholder">
                  <div className="placeholder-content">
                    <h4>NO VISUALS</h4>
                    <p>Data Stream Empty</p>
                  </div>
                </div>
              )}

              {activeEvent.signupLink && (
                <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                  <a
                    href={activeEvent.signupLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="event-signup-btn"
                  >
                    REGISTER NOW
                  </a>
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* Image Expand Modal - Portaled to body to avoid stacking context issues */}
        {expandedImage && ReactDOM.createPortal(
          <div className="modal-overlay" onClick={closeImageModal}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={closeImageModal}>×</button>
              <img src={expandedImage} alt="Expanded view" className="modal-image" />

              {/* Navigation arrows in modal */}
              {activeEvent.images && activeEvent.images.length > 1 && (
                <>
                  <button className="modal-nav modal-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }} aria-label="Previous image">
                    &lt;
                  </button>
                  <button className="modal-nav modal-next" onClick={(e) => { e.stopPropagation(); nextImage(); }} aria-label="Next image">
                    &gt;
                  </button>

                  {/* Image counter */}
                  <div className="modal-counter">
                    {activeImageIndex + 1} / {activeEvent.images.length}
                  </div>
                </>
              )}
            </div>
            {/* The original styles for .image-modal and its children are already defined in the global style block below.
                Adding a <style jsx> block here would require a specific CSS-in-JS setup (like styled-jsx for Next.js)
                and would be redundant or potentially cause issues if not handled correctly.
                We rely on the existing global styles for the modal. */}
          </div>,
          document.getElementById('modal-root') || document.body
        )}
      </div>

      <style>{`
        .events {
          position: relative;
          padding-bottom: 4rem;
        }

        .section-title {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          text-align: center;
          color: var(--color-primary);
        }

        .section-subtitle {
          text-align: center;
          color: var(--color-text-muted);
          margin-bottom: 2rem;
          font-size: 0.9rem;
        }

        /* Filter Toggle */
        .filter-toggle {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .filter-btn {
          background: transparent;
          border: 1px solid var(--color-primary);
          color: var(--color-primary);
          padding: 0.5rem 1.5rem;
          font-family: var(--font-retro);
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          overflow: hidden;
        }

        .filter-btn.active {
          background: var(--color-primary);
          color: #000;
          box-shadow: 0 0 10px var(--color-primary-glow);
          font-weight: bold;
        }

        .filter-btn:hover {
          box-shadow: 0 0 15px var(--color-primary-glow);
        }

        .no-events-msg {
          color: var(--color-text-muted);
          font-family: var(--font-retro);
          text-align: center;
          width: 100%;
          padding: 2rem;
          border: 1px dashed var(--color-text-muted);
          opacity: 0.7;
        }

        /* Tabs */
        .events-tabs {
            display: flex;
            justify-content: center;
            gap: 1rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }

        .event-tab {
            background: rgba(0, 0, 0, 0.6);
            border: 1px solid var(--color-text-muted);
            color: var(--color-text-muted);
            padding: 0.8rem 2rem;
            font-family: var(--font-retro);
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 0.9rem;
            position: relative;
            overflow: hidden;
            clip-path: polygon(10% 0, 100% 0, 100% 80%, 90% 100%, 0 100%, 0 20%);
        }

        .event-tab:hover {
            border-color: var(--color-primary);
            color: var(--color-primary);
            background: rgba(0, 240, 255, 0.1);
            text-shadow: 0 0 8px var(--color-primary);
        }

        .event-tab.active {
            background: var(--color-primary);
            color: #000;
            border-color: var(--color-primary);
            box-shadow: 0 0 20px var(--color-primary-glow);
            font-weight: 800;
        }

        /* Active Display - Cyber HUD */
        .active-event-display {
            display: grid;
            grid-template-columns: 1fr 1fr; /* Balanced columns for portrait image */
            gap: 3rem;
            align-items: start;
            background: rgba(5, 10, 20, 0.9);
            padding: 2rem;
            border: 1px solid var(--color-primary);
            border-radius: 4px;
            position: relative;
            box-shadow: 0 0 30px rgba(0, 0, 0, 0.8);
            animation: fadeIn 0.5s ease;
        }

        /* HUD Corners */
        .active-event-display::before,
        .active-event-display::after {
            content: '';
            position: absolute;
            width: 15px;
            height: 15px;
            border: 2px solid var(--color-accent);
            transition: all 0.3s ease;
        }
        .active-event-display::before {
            top: -2px;
            left: -2px;
            border-right: none;
            border-bottom: none;
        }
        .active-event-display::after {
            bottom: -2px;
            right: -2px;
            border-left: none;
            border-top: none;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .event-details-panel {
            position: relative;
        }

        .event-meta {
            display: grid;
            grid-template-columns: 1fr;
            gap: 0.8rem;
            margin-bottom: 1.5rem;
            font-family: var(--font-retro);
            font-size: 0.85rem;
        }

        .meta-item {
            background: rgba(255, 255, 255, 0.05);
            padding: 0.6rem 1rem;
            border-left: 3px solid var(--color-accent);
            display: flex;
            flex-direction: column;
            gap: 0.2rem;
        }

        .meta-label {
            color: var(--color-text-muted);
            font-size: 0.65rem;
            letter-spacing: 1px;
        }

        .meta-value {
            color: var(--color-text);
            font-weight: bold;
            text-shadow: 0 0 5px rgba(255, 255, 255, 0.3);
        }

        .glitch-text {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--color-text);
          position: relative;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          line-height: 1;
          letter-spacing: -1px;
        }

        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .glitch-text::before {
          left: 2px;
          text-shadow: -1px 0 red;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim-1 5s infinite linear alternate-reverse;
        }

        .glitch-text::after {
          left: -2px;
          text-shadow: -1px 0 blue;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim-2 5s infinite linear alternate-reverse;
        }

        @keyframes glitch-anim-1 {
          0% { clip: rect(30px, 9999px, 10px, 0); }
          20% { clip: rect(80px, 9999px, 90px, 0); }
          40% { clip: rect(10px, 9999px, 50px, 0); }
          60% { clip: rect(40px, 9999px, 20px, 0); }
          80% { clip: rect(70px, 9999px, 100px, 0); }
          100% { clip: rect(20px, 9999px, 60px, 0); }
        }

        @keyframes glitch-anim-2 {
          0% { clip: rect(60px, 9999px, 80px, 0); }
          20% { clip: rect(10px, 9999px, 30px, 0); }
          40% { clip: rect(90px, 9999px, 10px, 0); }
          60% { clip: rect(30px, 9999px, 50px, 0); }
          80% { clip: rect(50px, 9999px, 20px, 0); }
          100% { clip: rect(70px, 9999px, 90px, 0); }
        }

        .terminal-text {
          font-family: var(--font-retro);
          color: var(--color-primary);
          margin-bottom: 1.5rem;
          font-size: 0.8rem;
          line-height: 1.6;
          opacity: 0.9;
          border-top: 1px dashed rgba(0, 240, 255, 0.3);
          border-bottom: 1px dashed rgba(0, 240, 255, 0.3);
          padding: 0.8rem 0;
        }

        .blink {
            animation: blink 1s step-end infinite;
        }
        @keyframes blink { 50% { opacity: 0; } }

        .event-desc {
            font-size: 1rem;
            color: var(--color-text-muted);
            line-height: 1.6;
            margin-bottom: 2rem;
        }

        .event-highlights {
            display: grid;
            grid-template-columns: 1fr;
            gap: 0.6rem;
        }
        .event-highlights li {
            position: relative;
            padding-left: 1.5rem;
            color: var(--color-text);
            font-size: 0.9rem;
            display: flex;
            align-items: center;
        }
        .event-highlights li::before {
            content: '>';
            position: absolute;
            left: 0;
            color: var(--color-accent);
            font-family: monospace;
            font-weight: bold;
            font-size: 1.2rem;
            line-height: 1;
            text-shadow: 0 0 5px var(--color-accent);
        }

        .event-signup-btn {
            display: inline-block;
            /* margin-top removed as it's handled by wrapper now */
            background: var(--color-primary);
            color: #000;
            padding: 1.2rem 3rem; /* Larger padding */
            font-family: var(--font-retro);
            font-weight: 900; /* Extra bold */
            font-size: 1.2rem; /* Larger text */
            text-transform: uppercase;
            letter-spacing: 2px;
            border: 2px solid var(--color-primary);
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 0 20px var(--color-primary-glow);
            clip-path: polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px);
            animation: btnPulse 1.5s infinite; /* Faster pulse */
        }

        @keyframes btnPulse {
            0% { box-shadow: 0 0 20px var(--color-primary-glow); transform: scale(1); }
            50% { box-shadow: 0 0 40px var(--color-primary-glow), 0 0 10px var(--color-primary); transform: scale(1.02); }
            100% { box-shadow: 0 0 20px var(--color-primary-glow); transform: scale(1); }
        }

        .event-signup-btn:hover {
            background: transparent;
            color: var(--color-primary);
            box-shadow: 0 0 30px var(--color-primary-glow);
            text-shadow: 0 0 8px var(--color-primary);
            animation: none; /* Stop pulse on hover */
        }

        .event-signup-btn::before {
            content: '>> ';
            opacity: 1;
            margin-right: 5px;
            transition: transform 0.3s ease;
            display: inline-block;
        }

        .event-signup-btn:hover::before {
            transform: translateX(5px);
        }

        /* Visual Panel & Carousel */
        .visual-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1rem;
        }
        .visual-label {
            font-family: var(--font-retro);
            color: var(--color-primary);
            font-size: 0.9rem;
            letter-spacing: 2px;
        }
        .visual-line {
            flex: 1;
            height: 1px;
            background: linear-gradient(90deg, var(--color-primary), transparent);
        }

        .carousel-container {
            width: 100%;
            border-radius: 4px;
            overflow: hidden;
            box-shadow: 0 0 20px rgba(0, 240, 255, 0.15);
            border: 2px solid var(--color-primary);
            position: relative;
            background: #000;
            max-width: 400px; /* Limit width for portrait images */
            margin: 0 auto; /* Center it */
        }
        
        .scanline-overlay {
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
            z-index: 5;
            background-size: 100% 2px, 3px 100%;
            pointer-events: none;
        }

        .carousel-wrapper {
            position: relative;
            width: 100%;
            padding-top: 125%; /* 4:5 Aspect Ratio for Portrait/Social Post */
            background: radial-gradient(circle at center, #1a1a2e 0%, #000 100%);
        }
        
        .carousel-image {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover; /* Cover to fill the portrait frame */
            transition: opacity 0.5s ease;
            z-index: 1;
            opacity: 0;
        }
        
        .carousel-image.loaded {
            opacity: 1;
        }

        .image-loader {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 0;
        }

        .loader-spinner {
            width: 40px;
            height: 40px;
            border: 3px solid rgba(0, 240, 255, 0.1);
            border-top-color: var(--color-primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        .carousel-control {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(0, 0, 0, 0.6);
            color: var(--color-primary);
            border: 1px solid var(--color-primary);
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 10;
            font-family: monospace;
            font-size: 1.2rem;
            clip-path: polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%);
        }
        
        .carousel-control:hover {
            background: var(--color-primary);
            color: #000;
            box-shadow: 0 0 15px var(--color-primary-glow);
        }
        
        .carousel-control.prev { left: 10px; }
        .carousel-control.next { right: 10px; }

        .carousel-indicators {
            position: absolute;
            bottom: 15px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 8px;
            z-index: 10;
            background: rgba(0, 0, 0, 0.5);
            padding: 6px 12px;
            border-radius: 20px;
            border: 1px solid rgba(0, 240, 255, 0.3);
        }
        
        .indicator {
            width: 20px;
            height: 3px;
            border-radius: 2px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            cursor: pointer;
            transition: all 0.3s ease;
            padding: 0;
        }
        
        .indicator.active {
            background: var(--color-primary);
            box-shadow: 0 0 10px var(--color-primary);
        }

        .event-card-placeholder {
            background: linear-gradient(135deg, rgba(112, 0, 255, 0.05), rgba(0, 240, 255, 0.05));
            border: 2px dashed rgba(0, 240, 255, 0.3);
            border-radius: 4px;
            height: 300px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            overflow: hidden;
        }
        .placeholder-content {
            text-align: center;
            z-index: 1;
        }
        .placeholder-content h4 {
            font-size: 1.5rem;
            color: var(--color-text);
            opacity: 0.5;
            font-family: var(--font-retro);
        }

        /* Image Modal */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 20000; /* Ensure it's above navbar (z-index 10001) */
            animation: fadeIn 0.3s ease;
        }

        @keyframes modalFadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .modal-content {
            position: relative;
            max-width: 90vw;
            max-height: 90vh;
            animation: modalZoomIn 0.3s ease;
        }

        @keyframes modalZoomIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }

        .modal-image {
            max-width: 100%;
            max-height: 80vh; /* Reduced from 90vh to leave room for close button */
            object-fit: contain;
            border: 2px solid var(--color-primary);
            border-radius: 8px;
            box-shadow: 0 0 50px rgba(0, 240, 255, 0.4);
        }

        .modal-close {
            position: absolute;
            top: -50px;
            right: 0;
            background: rgba(0, 0, 0, 0.8);
            border: 2px solid var(--color-primary);
            color: var(--color-primary);
            font-size: 1.5rem;
            width: 45px;
            height: 45px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            font-family: monospace;
            line-height: 1;
            padding: 0;
            clip-path: polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%);
        }

        .modal-close:hover {
            background: var(--color-primary);
            color: #000;
            box-shadow: 0 0 15px var(--color-primary-glow);
        }

        .modal-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(0, 0, 0, 0.6);
            color: var(--color-primary);
            border: 1px solid var(--color-primary);
            width: 50px; /* Larger touch target */
            height: 50px; /* Larger touch target */
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            z-index: 20001;
            font-family: monospace;
            font-size: 1.5rem;
            clip-path: polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%);
        }

        .modal-nav:hover {
            background: var(--color-primary);
            color: #000;
            box-shadow: 0 0 15px var(--color-primary-glow);
        }

        .modal-prev {
            left: 20px;
        }

        .modal-next {
            right: 20px;
        }

        @media (max-width: 768px) {
            .modal-nav {
                width: 60px; /* Even larger for mobile thumbs */
                height: 60px;
                background: rgba(0, 0, 0, 0.8); /* More contrast */
            }
            .modal-prev {
                left: 10px;
            }
            .modal-next {
                right: 10px;
            }
            .modal-close {
                top: -60px; /* More space from top */
                width: 50px;
                height: 50px;
                font-size: 2rem;
            }
        }

        .modal-counter {
            position: absolute;
            bottom: -50px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.8);
            border: 2px solid var(--color-primary);
            color: var(--color-primary);
            padding: 0.5rem 1.5rem;
            border-radius: 20px;
            font-family: var(--font-retro);
            font-size: 1rem;
            letter-spacing: 2px;
        }

        @media (max-width: 900px) {
            .active-event-display {
                grid-template-columns: 1fr;
                gap: 2rem;
                padding: 1.5rem;
            }
            .event-details-panel {
                order: 2;
            }
            .event-visual-panel {
                order: 1;
            }
            .glitch-text {
                font-size: 1.8rem;
            }
            .carousel-container {
                max-width: 100%;
            }
            .carousel-indicators {
                padding: 4px 8px;
                gap: 6px;
            }
            .indicator {
                width: 12px;
                height: 2px;
                min-height: 0; /* Override global button styles */
                min-width: 0;  /* Override global button styles */
                padding: 0;
            }
        }
      `}</style>
    </section>
  );
};

export default Events;
