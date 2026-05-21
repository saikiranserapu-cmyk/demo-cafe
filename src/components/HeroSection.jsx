import React from 'react';
import { ArrowDown, Calendar } from 'lucide-react';

export default function HeroSection({ onBookingClick, children }) {
  return (
    <section style={styles.heroSection}>
      {/* Socials Vertical Sidebar (Far Left) */}
      <div className="social-sidebar" style={styles.socialSidebar}>
        <span style={styles.socialText}>YT</span>
        <span style={styles.socialSeparator}>✦</span>
        <span style={styles.socialText}>IG</span>
        <span style={styles.socialSeparator}>✦</span>
        <span style={styles.socialText}>FB</span>
        <div style={styles.socialLine}></div>
      </div>

      <div className="grid-2col" style={styles.heroGrid}>
        {/* Left Side: Elegant Text & Badge */}
        <div style={styles.heroTextContainer}>
          <div style={styles.badgeWrapper}>
            <span style={styles.welcomeSubtitle}>✦ FINE DINE EXPERIENCE ✦</span>
          </div>
          
          <h1 className="hero-heading" style={styles.heroHeading}>
            WHERE TASTE <br />
            MEETS <br />
            <span className="font-script hero-script" style={styles.heroScript}>elegance</span>
          </h1>

          <p style={styles.heroDescription}>
            Indulge in a premium fusion of culinary mastery and architectural beauty. 
            Explore our state-of-the-art interactive lounge or create your own custom 
            virtual beverage at our high-fidelity Barista station.
          </p>

          <div style={styles.heroButtons}>
            <button className="btn-gold" onClick={onBookingClick}>
              Explore Seating
            </button>
            <a href="#menu" className="btn-outline-gold" style={{ textDecoration: 'none' }}>
              View Our Menu
            </a>
          </div>

          {/* Floating Circle "BOOK NOW" Badge */}
          <div 
            className="floating-badge floating-badge-pos" 
            style={styles.floatingBadgePos}
            onClick={onBookingClick}
          >
            {/* SVG text path for circular text spinning */}
            <svg viewBox="0 0 100 100">
              <path
                id="circlePath"
                d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                fill="none"
              />
              <text fill="#cfa670" fontSize="8.5" fontWeight="600" letterSpacing="2.5">
                <textPath href="#circlePath">
                  BOOK NOW • BOOK NOW • BOOK NOW • 
                </textPath>
              </text>
            </svg>
            <div className="floating-badge-icon">
              <Calendar size={22} />
            </div>
          </div>
        </div>

        {/* Right Side: Arched viewport containing either 3D Canvas or WebGL fallback */}
        <div style={styles.archContainer}>
          <div className="arch-frame hero-arch" style={styles.heroArch}>
            {/* The 3D Canvas will be passed as a child */}
            {children}
          </div>
        </div>
      </div>

      {/* Elegant scroll notch at bottom */}
      <div style={styles.scrollNotchContainer}>
        <div style={styles.scrollNotch}>
          <ArrowDown size={14} color="#cfa670" style={styles.scrollArrow} />
        </div>
      </div>
    </section>
  );
}

const styles = {
  heroSection: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    backgroundColor: '#0b2721',
    padding: '120px 8% 80px 12%',
    overflow: 'hidden',
  },
  socialSidebar: {
    position: 'absolute',
    left: '4%',
    bottom: '80px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    zIndex: 10,
  },
  socialText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    fontWeight: '600',
    color: '#a3b8b4',
    letterSpacing: '0.1em',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
    transform: 'rotate(-90deg)',
    display: 'inline-block',
    margin: '10px 0',
    '&:hover': {
      color: '#cfa670',
    },
  },
  socialSeparator: {
    color: '#cfa670',
    fontSize: '8px',
  },
  socialLine: {
    width: '1px',
    height: '60px',
    backgroundColor: 'rgba(207, 166, 112, 0.3)',
    marginTop: '10px',
  },
  heroGrid: {
    width: '100%',
    maxWidth: '1600px',
    margin: '0 auto',
    zIndex: 5,
  },
  heroTextContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    textAlign: 'left',
    position: 'relative',
    paddingRight: '40px',
  },
  badgeWrapper: {
    marginBottom: '15px',
  },
  welcomeSubtitle: {
    fontFamily: "'Inter', sans-serif",
    color: '#cfa670',
    fontSize: '12px',
    fontWeight: '600',
    letterSpacing: '0.25em',
    textTransform: 'uppercase',
  },
  heroHeading: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '78px',
    fontWeight: '300',
    color: '#fdfbf7',
    lineHeight: '1.05',
    marginBottom: '25px',
    textTransform: 'uppercase',
  },
  heroScript: {
    fontFamily: "'Great Vibes', cursive",
    color: '#cfa670',
    fontSize: '92px',
    textTransform: 'none',
    display: 'block',
    marginTop: '5px',
    marginLeft: '20px',
    textShadow: '0 0 15px rgba(207, 166, 112, 0.2)',
  },
  heroDescription: {
    fontFamily: "'Inter', sans-serif",
    color: '#a3b8b4',
    fontSize: '15px',
    lineHeight: '1.8',
    marginBottom: '35px',
    maxWidth: '520px',
  },
  heroButtons: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  floatingBadgePos: {
    bottom: '-40px',
    right: '30px',
  },
  archContainer: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroArch: {
    width: '100%',
    maxWidth: '520px',
    aspectRatio: '0.78',
    height: '620px',
  },
  scrollNotchContainer: {
    position: 'absolute',
    bottom: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10,
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    pointerEvents: 'none',
  },
  scrollNotch: {
    width: '90px',
    height: '45px',
    borderTopLeftRadius: '90px',
    borderTopRightRadius: '90px',
    backgroundColor: '#0c2a23',
    border: '1px solid rgba(207, 166, 112, 0.2)',
    borderBottom: 'none',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingBottom: '8px',
  },
  scrollArrow: {
    animation: 'bounceArrow 2s infinite',
  },
};
