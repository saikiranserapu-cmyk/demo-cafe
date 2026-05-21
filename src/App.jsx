import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import MenuSection from './components/MenuSection';
import BookingModal from './components/BookingModal';
import ThreeCanvasContainer from './components/ThreeCanvasContainer';
import { CyberCoffeeMachine, DishShowcase, TableBookingMap } from './components/ThreeCafeModels';
import { Volume2, VolumeX, ArrowLeft, Info, HelpCircle } from 'lucide-react';
import './App.css';

export default function App() {
  const [bookingViewActive, setBookingViewActive] = useState(false);
  const [bookedTables, setBookedTables] = useState({
    3: { name: 'Lord Byron', guests: '2', date: '2026-05-21', time: '19:00' } // Pre-booked for realism
  });
  const [selectedTableId, setSelectedTableId] = useState(null);
  const [currentDishModel, setCurrentDishModel] = useState('appetizer');
  
  // Audio state
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioElement, setAudioElement] = useState(null);

  // Initialize atmospheric ambient music
  useEffect(() => {
    // Elegant royalty-free cozy lofi jazz track
    const audio = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    audio.loop = true;
    audio.volume = 0.35;
    setAudioElement(audio);

    return () => {
      audio.pause();
    };
  }, []);

  const toggleAudio = () => {
    if (!audioElement) return;
    if (audioPlaying) {
      audioElement.pause();
      setAudioPlaying(false);
    } else {
      audioElement.play().catch(err => console.log('Autoplay blocked:', err));
      setAudioPlaying(true);
    }
  };

  const handleBookingConfirm = (tableId, formData) => {
    setBookedTables(prev => ({
      ...prev,
      [tableId]: formData
    }));
    setSelectedTableId(null);
  };

  const enterBookingView = () => {
    setBookingViewActive(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exitBookingView = () => {
    setBookingViewActive(false);
  };

  return (
    <div className="app-container">
      {/* Sound deck toggle in bottom-left */}
      <button 
        onClick={toggleAudio} 
        style={styles.audioToggleButton}
        className="glass-panel"
        title="Toggle Ambient Lofi"
      >
        {audioPlaying ? (
          <>
            <Volume2 size={16} color="#cfa670" style={styles.audioIcon} />
            <span style={styles.audioText}>LOFI ACTIVE</span>
          </>
        ) : (
          <>
            <VolumeX size={16} color="#a3b8b4" style={styles.audioIcon} />
            <span style={styles.audioTextMuted}>TUNE IN</span>
          </>
        )}
      </button>

      {/* Main Orchestrator Views */}
      {!bookingViewActive ? (
        <>
          {/* Main Landing View */}
          <Navbar onBookingClick={enterBookingView} />

          {/* Hero Section with Embedded 3D Coffee Maker */}
          <HeroSection onBookingClick={enterBookingView}>
            <ThreeCanvasContainer 
              fallbackImage="https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80"
              fallbackAlt="Luxury Cafe Background"
              cameraPos={[0.7, 0.3, 1.4]}
              fov={45}
            >
              <CyberCoffeeMachine position={[0, -0.15, 0]} />
            </ThreeCanvasContainer>
          </HeroSection>

          {/* Story Section with 3D Lounge Scene */}
          <StorySection>
            <ThreeCanvasContainer
              fallbackImage="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&auto=format&fit=crop&q=80"
              fallbackAlt="Cozy Lounge"
              cameraPos={[0, 0.4, 2.2]}
            >
              {/* Cozy floating table with details */}
              <group position={[0, -0.2, 0]}>
                {/* Floor glow ring */}
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.59, 0]}>
                  <torusGeometry args={[0.5, 0.01, 8, 32]} />
                  <meshBasicMaterial color="#cfa670" opacity={0.3} transparent />
                </mesh>
                {/* Table Stand */}
                <mesh position={[0, -0.2, 0]} castShadow>
                  <cylinderGeometry args={[0.03, 0.05, 0.8, 16]} />
                  <meshStandardMaterial color="#cfa670" roughness={0.1} metalness={0.9} />
                </mesh>
                {/* Table Top */}
                <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
                  <cylinderGeometry args={[0.42, 0.42, 0.04, 32]} />
                  <meshStandardMaterial color="#061915" roughness={0.3} metalness={0.8} />
                </mesh>
                {/* Floating Dish: Coffee Cup */}
                <DishShowcase modelType="espresso" position={[0, 0.3, 0]} scale={0.65} />
              </group>
            </ThreeCanvasContainer>
          </StorySection>

          {/* Menu Section with Interactive 3D Dish Showcase */}
          <MenuSection 
            currentDishModel={currentDishModel} 
            onDishSelect={setCurrentDishModel}
          >
            <ThreeCanvasContainer
              fallbackImage="https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=80"
              fallbackAlt="Tasty Food"
              cameraPos={[0, 0.5, 2.0]}
              enableControls={true}
            >
              <DishShowcase modelType={currentDishModel} position={[0, 0, 0]} scale={1.1} />
            </ThreeCanvasContainer>
          </MenuSection>

          {/* Elegant Footer */}
          <footer style={styles.footer}>
            <div className="footer-content">
              <span style={styles.footerLogo}>Tastyc</span>
              <p style={styles.footerCopyright}>
                © 2026 TASTYC INC. ALL RIGHTS RESERVED. POWERED BY 3D WEBGL NODE.
              </p>
              <span style={styles.footerLinks}>YT • IG • FB • LI</span>
            </div>
          </footer>
        </>
      ) : (
        /* 3D Seating Map Booking View (Cinematic Focus) */
        <div style={styles.bookingContainer}>
          <div className="glass-panel booking-header-bar">
            <button style={styles.backBtn} onClick={exitBookingView}>
              <ArrowLeft size={16} color="#cfa670" />
              <span>RETURN TO LANDING</span>
            </button>
            <div style={styles.headerInfo}>
              <span style={styles.headerTitle}>3D SEATING PLAN</span>
              <span style={styles.headerSubtitle}>TASTYC DIGITAL LOUNGE</span>
            </div>
            <div style={styles.bookingStatusGuide}>
              <div style={styles.guideItem}>
                <span style={{ ...styles.guideDot, backgroundColor: '#2bb352' }}></span>
                <span>OPEN</span>
              </div>
              <div style={styles.guideItem}>
                <span style={{ ...styles.guideDot, backgroundColor: '#ff4141' }}></span>
                <span>RESERVED</span>
              </div>
            </div>
          </div>

          {/* Floating Interaction instruction */}
          <div className="glass-panel" style={styles.interactionInfo}>
            <Info size={14} color="#cfa670" style={{ marginRight: '8px' }} />
            <span>Drag to rotate floor map. Zoom to inspect. Select an open table (Green ring) to book.</span>
          </div>

          {/* Expanded 3D Table map canvas */}
          <div style={styles.fullscreenCanvasWrapper}>
            <ThreeCanvasContainer
              fallbackImage="https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80"
              fallbackAlt="Dining Floor Layout"
              cameraPos={[0, 5, 8.5]}
              fov={40}
            >
              <TableBookingMap 
                bookedTables={bookedTables} 
                onTableSelect={(tableId) => {
                  if (bookedTables[tableId]) {
                    alert(`Table ${tableId} is already booked by ${bookedTables[tableId].name}`);
                  } else {
                    setSelectedTableId(tableId);
                  }
                }} 
              />
            </ThreeCanvasContainer>
          </div>

          {/* Seating Details Card side panel */}
          <div className="glass-panel booking-details-sidebar">
            <h3 style={styles.sidebarHeader}>SEATING OVERVIEW</h3>
            <div style={styles.sidebarList}>
              {[1, 2, 3, 4, 5, 6].map(id => {
                const bookData = bookedTables[id];
                return (
                  <div key={id} style={styles.sidebarItem}>
                    <div style={styles.sidebarItemHeader}>
                      <span style={{
                        ...styles.statusTag,
                        backgroundColor: bookData ? 'rgba(255, 65, 65, 0.15)' : 'rgba(43, 179, 82, 0.15)',
                        color: bookData ? '#ff4141' : '#2bb352',
                        borderColor: bookData ? '#ff4141' : '#2bb352'
                      }}>
                        {bookData ? 'RESERVED' : 'AVAILABLE'}
                      </span>
                      <span style={styles.sidebarItemName}>Table {id}</span>
                    </div>
                    {bookData && (
                      <div style={styles.bookingDataRow}>
                        <span style={styles.bookingUser}>Reserved by: <strong>{bookData.name}</strong></span>
                        <span style={styles.bookingMeta}>{bookData.guests} Guests • {bookData.time}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Booking Form Dialog Modal */}
      {selectedTableId !== null && (
        <BookingModal 
          activeTableId={selectedTableId}
          onClose={() => setSelectedTableId(null)}
          onConfirm={handleBookingConfirm}
        />
      )}
    </div>
  );
}

const styles = {
  audioToggleButton: {
    position: 'fixed',
    bottom: '25px',
    left: '25px',
    zIndex: 999,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 18px',
    cursor: 'pointer',
    border: '1.5px solid rgba(207, 166, 112, 0.25)',
    boxShadow: '0 10px 25px rgba(0,0,0,0.4)',
    transition: 'all 0.3s ease',
    borderRadius: '0px',
    '&:hover': {
      borderColor: '#cfa670',
      boxShadow: '0 10px 30px rgba(207, 166, 112, 0.2)',
    },
  },
  audioIcon: {
    display: 'flex',
    alignItems: 'center',
  },
  audioText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '10px',
    fontWeight: '700',
    color: '#cfa670',
    letterSpacing: '0.15em',
  },
  audioTextMuted: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '10px',
    fontWeight: '700',
    color: '#a3b8b4',
    letterSpacing: '0.15em',
  },
  footer: {
    backgroundColor: '#061915',
    borderTop: '1px solid rgba(207, 166, 112, 0.1)',
    padding: '50px 8%',
    textAlign: 'center',
    position: 'relative',
    zIndex: 2,
  },
  footerLogo: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '28px',
    fontWeight: '600',
    color: '#cfa670',
  },
  footerCopyright: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    color: '#a3b8b4',
    letterSpacing: '0.1em',
  },
  footerLinks: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    color: '#cfa670',
    letterSpacing: '0.2em',
  },
  bookingContainer: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#061915',
    position: 'relative',
  },
  backBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    fontWeight: '700',
    color: '#cfa670',
    letterSpacing: '0.15em',
  },
  headerInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  headerTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '24px',
    fontWeight: '600',
    color: '#fdfbf7',
    letterSpacing: '0.05em',
  },
  headerSubtitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '9px',
    color: '#cfa670',
    letterSpacing: '0.25em',
    marginTop: '2px',
  },
  bookingStatusGuide: {
    display: 'flex',
    gap: '20px',
  },
  guideItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    color: '#a3b8b4',
    letterSpacing: '0.05em',
  },
  guideDot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    display: 'inline-block',
  },
  interactionInfo: {
    position: 'absolute',
    top: '110px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    padding: '10px 24px',
    fontSize: '12px',
    fontFamily: "'Inter', sans-serif",
    color: '#a3b8b4',
    border: '1px solid rgba(207, 166, 112, 0.15)',
    textAlign: 'center',
    width: '90%',
    maxWidth: '700px',
    justifyContent: 'center',
    boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
  },
  fullscreenCanvasWrapper: {
    flexGrow: 1,
    width: '100%',
    height: 'calc(100vh - 120px)',
    position: 'relative',
    zIndex: 1,
  },
  sidebarHeader: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '20px',
    color: '#cfa670',
    borderBottom: '1.5px solid rgba(207, 166, 112, 0.2)',
    paddingBottom: '10px',
    marginBottom: '20px',
    letterSpacing: '0.05em',
  },
  sidebarList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  sidebarItem: {
    display: 'flex',
    flexDirection: 'column',
    borderBottom: '1px dashed rgba(163, 184, 180, 0.15)',
    paddingBottom: '12px',
  },
  sidebarItemHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  sidebarItemName: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '13px',
    fontWeight: '600',
    color: '#fdfbf7',
  },
  statusTag: {
    fontSize: '9px',
    fontWeight: '700',
    padding: '2px 8px',
    border: '1px solid',
    borderRadius: '1px',
    fontFamily: "'Inter', sans-serif",
  },
  bookingDataRow: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  bookingUser: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '12px',
    color: '#a3b8b4',
  },
  bookingMeta: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    color: '#cfa670',
  },
};
