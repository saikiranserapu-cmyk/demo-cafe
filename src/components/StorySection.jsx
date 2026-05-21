import React from 'react';
import { Leaf, Award, Eye } from 'lucide-react';

export default function StorySection({ children }) {
  return (
    <section id="story" className="section-padding" style={styles.storySection}>
      <div className="section-subtitle">
        <span>✦</span> Our Story <span>✦</span>
      </div>

      <h2 className="story-main-title">
        Enjoy Every Moment with Tasty
        <span className="inline-oval">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=120&auto=format&fit=crop&q=80" alt="Tasty Pasta" />
        </span>
        Breakfast, Hearty
        <span className="inline-oval">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=120&auto=format&fit=crop&q=80" alt="Mains" />
        </span>
        Mains & 
        <span className="inline-oval">
          <img src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=120&auto=format&fit=crop&q=80" alt="Drinks" />
        </span>
        Drinks
      </h2>

      <div className="grid-2col" style={styles.storyGrid}>
        {/* Left Column: Descriptive Text & Features */}
        <div style={styles.textColumn}>
          <p style={styles.loremParagraph}>
            Tastyc is more than just a place to dine; it is a meticulously crafted 
            sanctuary. What started as an ambition to fuse culinary masterpieces with 
            cutting-edge interactive art has evolved into an architectural milestone. 
            Step inside a world where physical limits dissolve into glowing volumetric light 
            and delicious aromatics.
          </p>

          <div style={styles.featuresRow}>
            {/* Feature 1 */}
            <div style={styles.featureItem}>
              <div style={styles.iconCircle}>
                <Leaf size={28} color="#cfa670" />
              </div>
              <div style={styles.featureText}>
                <h4 style={styles.featureTitle}>Hygienic Food</h4>
                <p style={styles.featureDesc}>
                  Exquisite farm-to-table organic ingredients verified for pristine quality and clean sourcing.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div style={styles.featureItem}>
              <div style={styles.iconCircle}>
                <Award size={28} color="#cfa670" />
              </div>
              <div style={styles.featureText}>
                <h4 style={styles.featureTitle}>Fresh Ambience</h4>
                <p style={styles.featureDesc}>
                  A sensory escape escape filled with warm wooden surfaces, deep greens, glowing fixtures, and soothing lofi.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Arched 3D Room View */}
        <div style={styles.archColumn}>
          <div className="arch-frame story-arch">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  storySection: {
    backgroundColor: '#061915',
    borderTop: '1px solid rgba(207, 166, 112, 0.1)',
    borderBottom: '1px solid rgba(207, 166, 112, 0.1)',
    textAlign: 'center',
    position: 'relative',
    zIndex: 2,
  },
  storyGrid: {
    maxWidth: '1600px',
    margin: '0 auto',
    width: '100%',
    textAlign: 'left',
  },
  textColumn: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    paddingRight: '30px',
  },
  loremParagraph: {
    fontFamily: "'Inter', sans-serif",
    color: '#a3b8b4',
    fontSize: '15px',
    lineHeight: '1.8',
    marginBottom: '40px',
  },
  featuresRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  featureItem: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    border: '1px solid rgba(207, 166, 112, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    backgroundColor: 'rgba(12, 42, 35, 0.5)',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
  },
  featureText: {
    display: 'flex',
    flexDirection: 'column',
  },
  featureTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '22px',
    color: '#fdfbf7',
    fontWeight: '600',
    letterSpacing: '0.05em',
    marginBottom: '6px',
    textTransform: 'uppercase',
  },
  featureDesc: {
    fontFamily: "'Inter', sans-serif",
    color: '#a3b8b4',
    fontSize: '14px',
    lineHeight: '1.6',
  },
  archColumn: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
};
