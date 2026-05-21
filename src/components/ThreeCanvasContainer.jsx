import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Loader } from '@react-three/drei';

// A lightweight WebGL checker
function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

export default function ThreeCanvasContainer({ 
  fallbackImage, 
  fallbackAlt,
  cameraPos = [0, 2, 5],
  fov = 45,
  enableControls = true,
  children 
}) {
  const [webGLSupported, setWebGLSupported] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setWebGLSupported(checkWebGLSupport());
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div style={styles.loaderContainer}>
        <div style={styles.spinner}></div>
        <span style={styles.loaderText}>CALIBRATING 3D NODE...</span>
      </div>
    );
  }

  // If WebGL is not supported, return the elegant 2D image gallery fallback matching the arch
  if (!webGLSupported) {
    return (
      <div className="webgl-fallback" style={styles.fallbackWrapper}>
        <img 
          src={fallbackImage || "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80"} 
          alt={fallbackAlt || "Tastyc Fallback"} 
          style={styles.fallbackImg} 
        />
        <div style={styles.fallbackOverlay}>
          <span style={styles.fallbackBadge}>2D CLASSIC VIEW</span>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.canvasContainer}>
      <Suspense fallback={
        <div style={styles.loaderContainer}>
          <div style={styles.spinner}></div>
          <span style={styles.loaderText}>HEATING ESPRESSO BOILERS...</span>
        </div>
      }>
        <Canvas
          shadows
          camera={{ position: cameraPos, fov: fov }}
          style={styles.canvas}
          gl={{ antialias: true, alpha: true }}
        >
          {/* Main atmospheric lighting */}
          <ambientLight intensity={0.5} />
          
          {/* Golden Warm Accent Spotlight */}
          <spotLight
            position={[10, 15, 10]}
            angle={0.3}
            penumbra={1}
            intensity={1.5}
            castShadow
            color="#cfa670"
            shadow-mapSize={[1024, 1024]}
          />
          
          {/* Forest Green Fill Light */}
          <pointLight 
            position={[-8, 5, -5]} 
            intensity={1.2} 
            color="#0c2a23" 
          />

          {/* Golden Floor Accent Glow Light */}
          <directionalLight 
            position={[0, -5, 5]} 
            intensity={0.6} 
            color="#cfa670" 
          />

          {/* Children models will be injected here */}
          {children}

          {enableControls && (
            <OrbitControls 
              enableZoom={true} 
              maxPolarAngle={Math.PI / 2 - 0.05} // don't go below floor
              minDistance={1.8}
              maxDistance={12}
              makeDefault
            />
          )}
        </Canvas>
      </Suspense>
    </div>
  );
}

const styles = {
  canvasContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
    backgroundColor: '#061915',
    cursor: 'grab',
  },
  canvas: {
    width: '100%',
    height: '100%',
    outline: 'none',
  },
  loaderContainer: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#061915',
    padding: '40px',
  },
  spinner: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: '2px solid rgba(207, 166, 112, 0.2)',
    borderTopColor: '#cfa670',
    animation: 'spin 1s linear infinite',
    marginBottom: '15px',
  },
  loaderText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '11px',
    fontWeight: '700',
    color: '#cfa670',
    letterSpacing: '0.2em',
  },
  fallbackWrapper: {
    position: 'relative',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  fallbackImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.6s ease',
  },
  fallbackOverlay: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 5,
  },
  fallbackBadge: {
    backgroundColor: 'rgba(6, 25, 21, 0.8)',
    border: '1.5px solid #cfa670',
    color: '#cfa670',
    fontFamily: "'Inter', sans-serif",
    fontSize: '10px',
    fontWeight: '700',
    padding: '6px 14px',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
  },
};
