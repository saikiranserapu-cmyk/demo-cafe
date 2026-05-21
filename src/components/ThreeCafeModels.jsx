import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// -------------------------------------------------------------
// STEAM PARTICLES COMPONENT
// Generates beautiful rising, fading volumetric steam particles
// -------------------------------------------------------------
export function SteamParticles({ count = 25, position = [0, 0, 0] }) {
  const mesh = useRef();
  
  // Initialize particles with randomized offsets, speeds, and sizes
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 0.15,
        y: Math.random() * 0.8,
        z: (Math.random() - 0.5) * 0.15,
        speedY: 0.005 + Math.random() * 0.007,
        speedX: (Math.random() - 0.5) * 0.001,
        scale: 0.01 + Math.random() * 0.02,
        opacity: 0.3 + Math.random() * 0.5,
        life: Math.random() // randomized initial age
      });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    if (!mesh.current) return;

    particles.forEach((p, idx) => {
      // Advance age
      p.life += 0.01;
      if (p.life > 1) {
        // Reset particle
        p.life = 0;
        p.y = 0;
        p.x = (Math.random() - 0.5) * 0.12;
        p.z = (Math.random() - 0.5) * 0.12;
        p.opacity = 0.3 + Math.random() * 0.5;
      } else {
        // Rise and spread
        p.y += p.speedY;
        p.x += p.speedX;
        // Fade out near end of life
        p.opacity = THREE.MathUtils.lerp(p.opacity, 0, 0.05);
      }

      // Position particle
      dummy.position.set(position[0] + p.x, position[1] + p.y, position[2] + p.z);
      
      // Grow particle as it rises
      const scaleVal = p.scale * (1 + p.life * 1.5);
      dummy.scale.set(scaleVal, scaleVal, scaleVal);
      
      dummy.updateMatrix();
      mesh.current.setMatrixAt(idx, dummy.matrix);
    });

    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial 
        color="#dfd9cd" 
        transparent 
        opacity={0.3} 
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

// -------------------------------------------------------------
// PROCEDURAL CYBER COFFEE MACHINE
// Beautifully crafted using primitive geometries with metallic gold and glowing textures
// -------------------------------------------------------------
export function CyberCoffeeMachine(props) {
  const groupRef = useRef();

  useFrame((state) => {
    // Gentle floating effect for the bar scene
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.2) * 0.04;
    }
  });

  return (
    <group ref={groupRef} {...props}>
      {/* Heavy Base Plate */}
      <mesh position={[0, -0.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.12, 1.0]} />
        <meshStandardMaterial color="#061915" roughness={0.3} metalness={0.9} />
      </mesh>

      {/* Main Body Column */}
      <mesh position={[-0.45, 0.1, 0]} castShadow>
        <boxGeometry args={[0.5, 1.3, 0.9]} />
        <meshStandardMaterial color="#081e19" roughness={0.4} metalness={0.75} />
      </mesh>

      {/* Golden Accents Column Trim */}
      <mesh position={[-0.45, 0.1, 0.46]} castShadow>
        <boxGeometry args={[0.52, 1.2, 0.02]} />
        <meshStandardMaterial color="#cfa670" roughness={0.15} metalness={0.9} />
      </mesh>

      {/* Boiler Cylinder (Holo Chrome Core) */}
      <mesh position={[0.1, 0.2, 0]} rotation={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.9, 32]} />
        <meshStandardMaterial color="#cfa670" roughness={0.1} metalness={0.9} />
      </mesh>

      {/* Glowing Neon energy pipe */}
      <mesh position={[0.1, 0.2, 0.31]}>
        <cylinderGeometry args={[0.02, 0.02, 0.7, 16]} />
        <meshBasicMaterial color="#cfa670" />
      </mesh>

      {/* Secondary Chrome boiler piping */}
      <mesh position={[-0.15, 0.4, 0.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 0.3, 16]} />
        <meshStandardMaterial color="#fdfbf7" roughness={0.1} metalness={1.0} />
      </mesh>

      {/* Coffee Dispenser Nozzle Head */}
      <group position={[0.2, 0.1, 0.2]}>
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.15, 0.2]} />
          <meshStandardMaterial color="#061915" roughness={0.2} metalness={0.9} />
        </mesh>
        {/* Double spouts */}
        <mesh position={[-0.05, -0.1, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.01, 0.1, 8]} />
          <meshStandardMaterial color="#cfa670" metalness={0.9} />
        </mesh>
        <mesh position={[0.05, -0.1, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.01, 0.1, 8]} />
          <meshStandardMaterial color="#cfa670" metalness={0.9} />
        </mesh>
        {/* Steam rising from nozzle spouts */}
        <SteamParticles count={15} position={[0, -0.1, 0]} />
      </group>

      {/* Digital pressure dial gauge */}
      <group position={[-0.19, 0.5, 0.25]} rotation={[0, Math.PI / 4, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.08, 0.08, 0.04, 16]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#0c2a23" roughness={0.2} metalness={0.8} />
        </mesh>
        {/* Dial Face */}
        <mesh position={[0, 0, 0.021]} rotation={[Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.06, 16]} />
          <meshBasicMaterial color="#cfa670" />
        </mesh>
      </group>

      {/* Glowing Neon status band */}
      <mesh position={[-0.45, 0.65, 0]}>
        <boxGeometry args={[0.52, 0.03, 0.92]} />
        <meshBasicMaterial color="#cfa670" />
      </mesh>
    </group>
  );
}

// -------------------------------------------------------------
// INTERACTIVE 3D DISH SHOWCASE
// Dynamically constructs and rotates 3D geometric dishes
// -------------------------------------------------------------
export function DishShowcase({ modelType = 'cake', ...props }) {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      // Spinning animation
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
      // Gentle floating animation
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.5) * 0.15;
    }
  });

  return (
    <group ref={meshRef} {...props}>
      {/* Elegant Golden Display Platter Base */}
      <mesh position={[0, -0.7, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.7, 0.8, 0.1, 32]} />
        <meshStandardMaterial color="#cfa670" roughness={0.15} metalness={0.9} />
      </mesh>
      <mesh position={[0, -0.8, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.3, 0.2, 16]} />
        <meshStandardMaterial color="#061915" roughness={0.4} metalness={0.9} />
      </mesh>

      {/* Procedural dish rendering based on modelType */}
      {modelType === 'cake' && (
        <group position={[0, -0.3, 0]}>
          {/* Main Cheesecake Layer */}
          <mesh castShadow>
            <cylinderGeometry args={[0.45, 0.45, 0.4, 32]} />
            <meshStandardMaterial color="#f7eed5" roughness={0.5} />
          </mesh>
          {/* Chocolate Crust bottom */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.46, 0.46, 0.05, 32]} />
            <meshStandardMaterial color="#42250d" roughness={0.8} />
          </mesh>
          {/* Crimson Strawberry Glaze Layer */}
          <mesh position={[0, 0.21, 0]} castShadow>
            <cylinderGeometry args={[0.43, 0.43, 0.03, 32]} />
            <meshStandardMaterial color="#9c1015" roughness={0.2} metalness={0.1} />
          </mesh>
          {/* Strawberry topping */}
          <mesh position={[0, 0.26, 0]} castShadow>
            <sphereGeometry args={[0.07, 16, 16]} scale={[1, 1.4, 1]} />
            <meshStandardMaterial color="#b31218" roughness={0.3} />
          </mesh>
          {/* Glowing Speck of Gold Leaf */}
          <mesh position={[0.15, 0.23, 0.1]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshBasicMaterial color="#cfa670" />
          </mesh>
        </group>
      )}

      {modelType === 'pasta' && (
        <group position={[0, -0.4, 0]}>
          {/* Ceramic Forest Green Bowl */}
          <mesh castShadow>
            <cylinderGeometry args={[0.55, 0.35, 0.25, 32]} />
            <meshStandardMaterial color="#0c2a23" roughness={0.2} metalness={0.8} />
          </mesh>
          {/* Food content: Twirling pasta block */}
          <mesh position={[0, 0.08, 0]} castShadow>
            <torusGeometry args={[0.24, 0.08, 12, 24]} rotation={[Math.PI / 6, 0, 0]} />
            <meshStandardMaterial color="#ebd59b" roughness={0.6} />
          </mesh>
          <mesh position={[0.05, 0.1, 0]} castShadow>
            <torusGeometry args={[0.18, 0.08, 12, 24]} rotation={[-Math.PI / 8, Math.PI / 4, 0]} />
            <meshStandardMaterial color="#ebd59b" roughness={0.6} />
          </mesh>
          {/* Red cherry tomato elements */}
          <mesh position={[-0.05, 0.2, 0.05]} castShadow>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#cc1b21" roughness={0.3} />
          </mesh>
          {/* Pasta Steam particles */}
          <SteamParticles count={15} position={[0, 0.1, 0]} />
        </group>
      )}

      {modelType === 'sandwich' && (
        <group position={[0, -0.3, 0]} rotation={[0.4, 0.4, 0]}>
          {/* Bottom Bread Slices (Triangle wedge) */}
          <mesh castShadow position={[0, -0.1, 0]}>
            <boxGeometry args={[0.6, 0.08, 0.6]} />
            <meshStandardMaterial color="#d4b483" roughness={0.9} />
          </mesh>
          {/* Cheese Layer */}
          <mesh position={[0, -0.05, 0]} rotation={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[0.62, 0.02, 0.62]} />
            <meshStandardMaterial color="#fabc2a" roughness={0.4} />
          </mesh>
          {/* Greens/Lettuce Layer */}
          <mesh position={[0, -0.02, 0]} rotation={[0, -0.1, 0]} castShadow>
            <boxGeometry args={[0.64, 0.04, 0.64]} />
            <meshStandardMaterial color="#42873c" roughness={0.9} />
          </mesh>
          {/* Turkey Layer */}
          <mesh position={[0, 0.02, 0]} castShadow>
            <boxGeometry args={[0.58, 0.05, 0.58]} />
            <meshStandardMaterial color="#e5c1a7" roughness={0.7} />
          </mesh>
          {/* Top Bread Wedge */}
          <mesh castShadow position={[0, 0.08, 0]}>
            <boxGeometry args={[0.6, 0.08, 0.6]} />
            <meshStandardMaterial color="#d4b483" roughness={0.9} />
          </mesh>
        </group>
      )}

      {modelType === 'salad' && (
        <group position={[0, -0.4, 0]}>
          {/* Wooden Salad Bowl */}
          <mesh castShadow>
            <cylinderGeometry args={[0.55, 0.35, 0.25, 32]} />
            <meshStandardMaterial color="#301f11" roughness={0.8} />
          </mesh>
          {/* Salad Greens - bunch of green spheres */}
          <mesh position={[0, 0.05, 0]} castShadow>
            <sphereGeometry args={[0.2, 8, 8]} scale={[1.5, 0.7, 1.5]} />
            <meshStandardMaterial color="#4d943c" roughness={0.9} />
          </mesh>
          <mesh position={[0.1, 0.08, -0.05]} castShadow>
            <sphereGeometry args={[0.15, 8, 8]} scale={[1, 0.7, 1]} />
            <meshStandardMaterial color="#6aa84f" roughness={0.9} />
          </mesh>
          {/* Scattered white feta cheese cubes */}
          <mesh position={[-0.1, 0.12, 0.05]} castShadow>
            <boxGeometry args={[0.06, 0.06, 0.06]} />
            <meshStandardMaterial color="#faf9f5" roughness={0.9} />
          </mesh>
          <mesh position={[0.08, 0.12, 0.1]} castShadow>
            <boxGeometry args={[0.05, 0.05, 0.05]} />
            <meshStandardMaterial color="#faf9f5" roughness={0.9} />
          </mesh>
        </group>
      )}

      {modelType === 'appetizer' && (
        <group position={[0, -0.3, 0]}>
          {/* Bread Toast Base */}
          <mesh castShadow position={[0, -0.1, 0]}>
            <boxGeometry args={[0.45, 0.1, 0.45]} />
            <meshStandardMaterial color="#946a36" roughness={0.8} />
          </mesh>
          {/* Mushroom Cap */}
          <mesh castShadow position={[0, 0.1, 0]}>
            <sphereGeometry args={[0.2, 16, 16]} scale={[1.2, 0.7, 1.2]} />
            <meshStandardMaterial color="#735741" roughness={0.6} />
          </mesh>
          {/* Stuffed stuffing filling core */}
          <mesh position={[0, 0.13, 0]} castShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.05, 12]} />
            <meshStandardMaterial color="#cfa670" roughness={0.7} />
          </mesh>
        </group>
      )}

      {modelType === 'mousse' && (
        <group position={[0, -0.4, 0]}>
          {/* Glossy Chocolate Dome */}
          <mesh position={[0, 0.12, 0]} castShadow>
            <sphereGeometry args={[0.38, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#1a0e05" roughness={0.08} metalness={0.2} />
          </mesh>
          {/* Golden Speck Flakes */}
          <mesh position={[0, 0.42, 0]}>
            <sphereGeometry args={[0.02, 6, 6]} />
            <meshBasicMaterial color="#cfa670" />
          </mesh>
          {/* Plate details */}
          <mesh position={[0.15, 0.13, -0.15]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#b31218" roughness={0.2} />
          </mesh>
        </group>
      )}

      {modelType === 'espresso' && (
        <group position={[0, -0.4, 0]}>
          {/* Saucer */}
          <mesh castShadow position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.42, 0.32, 0.04, 32]} />
            <meshStandardMaterial color="#faf9f6" roughness={0.15} />
          </mesh>
          {/* Cup */}
          <mesh castShadow position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.26, 0.18, 0.3, 32]} />
            <meshStandardMaterial color="#faf9f6" roughness={0.15} />
          </mesh>
          {/* Cup Gold Rim */}
          <mesh position={[0, 0.271, 0]}>
            <torusGeometry args={[0.258, 0.005, 8, 32]} rotation={[Math.PI / 2, 0, 0]} />
            <meshBasicMaterial color="#cfa670" />
          </mesh>
          {/* Dark Espresso Fluid inside */}
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.245, 0.245, 0.02, 32]} />
            <meshStandardMaterial color="#2d1d17" roughness={0.1} />
          </mesh>
          {/* Steam rising */}
          <SteamParticles count={20} position={[0, 0.25, 0]} />
        </group>
      )}

      {modelType === 'matcha' && (
        <group position={[0, -0.4, 0]}>
          {/* Ceramic Cup */}
          <mesh castShadow position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.38, 32]} />
            <meshStandardMaterial color="#0c2a23" roughness={0.2} metalness={0.9} />
          </mesh>
          {/* Gold Trim */}
          <mesh position={[0, 0.341, 0]}>
            <torusGeometry args={[0.278, 0.005, 8, 32]} rotation={[Math.PI / 2, 0, 0]} />
            <meshBasicMaterial color="#cfa670" />
          </mesh>
          {/* Green Matcha froth */}
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.27, 0.27, 0.02, 32]} />
            <meshStandardMaterial color="#6a9b47" roughness={0.8} />
          </mesh>
          {/* Steam rising */}
          <SteamParticles count={20} position={[0, 0.32, 0]} />
        </group>
      )}

      {/* Fallback default rotating shape if modelType not matching */}
      {!['cake', 'pasta', 'sandwich', 'salad', 'appetizer', 'mousse', 'espresso', 'matcha'].includes(modelType) && (
        <mesh position={[0, 0, 0]} castShadow>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color="#cfa670" roughness={0.1} metalness={0.9} />
        </mesh>
      )}
    </group>
  );
}

// -------------------------------------------------------------
// INTERACTIVE 3D TABLE RESERVATION MAP
// Clickable tables positioned elegantly inside the R3F Canvas
// -------------------------------------------------------------
export function TableBookingMap({ bookedTables = {}, onTableSelect }) {
  // Render 6 tables in a double row layout
  const tables = useMemo(() => [
    { id: 1, position: [-1.8, -0.5, -1.2], capacity: 2 },
    { id: 2, position: [0, -0.5, -1.2], capacity: 4 },
    { id: 3, position: [1.8, -0.5, -1.2], capacity: 2 },
    { id: 4, position: [-1.8, -0.5, 1.2], capacity: 4 },
    { id: 5, position: [0, -0.5, 1.2], capacity: 6 },
    { id: 6, position: [1.8, -0.5, 1.2], capacity: 4 }
  ], []);

  return (
    <group>
      {/* Elegant Polished Obsidian Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial color="#061915" roughness={0.4} metalness={0.9} />
      </mesh>

      {/* Golden Floor Grid lines (decor) */}
      <gridHelper args={[10, 10, '#cfa670', 'rgba(207, 166, 112, 0.08)']} position={[0, -0.59, 0]} />

      {/* Ambient background pillars for structural cafe feel */}
      <mesh position={[-4, 1.4, -4]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 4, 16]} />
        <meshStandardMaterial color="#081e19" roughness={0.3} />
      </mesh>
      <mesh position={[4, 1.4, -4]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 4, 16]} />
        <meshStandardMaterial color="#081e19" roughness={0.3} />
      </mesh>

      {/* List out tables */}
      {tables.map((table) => {
        const isBooked = !!bookedTables[table.id];
        // Greenish/Gold glow ring on floor if open, red if booked!
        const ringColor = isBooked ? '#ff4141' : '#2bb352';

        return (
          <group 
            key={table.id} 
            position={table.position}
            onClick={(e) => {
              e.stopPropagation();
              if (onTableSelect) onTableSelect(table.id);
            }}
          >
            {/* Clickable bounding box detector */}
            <mesh visible={false}>
              <boxGeometry args={[1.2, 1.3, 1.2]} />
            </mesh>

            {/* Glowing Ring Indicator on the floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
              <torusGeometry args={[0.48, 0.015, 8, 32]} />
              <meshBasicMaterial color={ringColor} />
            </mesh>

            {/* Soft upward pointing glow tube */}
            <mesh position={[0, 0.3, 0]}>
              <cylinderGeometry args={[0.45, 0.45, 0.6, 16, 1, true]} />
              <meshBasicMaterial 
                color={ringColor} 
                transparent 
                opacity={0.06} 
                blending={THREE.AdditiveBlending}
                side={THREE.DoubleSide} 
              />
            </mesh>

            {/* Central Pillar Table Stand */}
            <mesh position={[0, 0.2, 0]} castShadow>
              <cylinderGeometry args={[0.04, 0.07, 0.5, 16]} />
              <meshStandardMaterial color="#cfa670" roughness={0.1} metalness={0.9} />
            </mesh>

            {/* Table Circular Countertop */}
            <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.04, 32]} />
              <meshStandardMaterial color="#0c2a23" roughness={0.2} metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.46, 0]}>
              <torusGeometry args={[0.378, 0.005, 8, 32]} rotation={[Math.PI / 2, 0, 0]} />
              <meshBasicMaterial color="#cfa670" />
            </mesh>

            {/* 3D Chairs surrounding based on capacity */}
            {table.capacity >= 2 && (
              <>
                {/* Chair 1 */}
                <mesh position={[-0.45, 0.12, 0]} castShadow>
                  <cylinderGeometry args={[0.12, 0.12, 0.3, 16]} />
                  <meshStandardMaterial color="#061915" roughness={0.4} />
                </mesh>
                {/* Chair 2 */}
                <mesh position={[0.45, 0.12, 0]} castShadow>
                  <cylinderGeometry args={[0.12, 0.12, 0.3, 16]} />
                  <meshStandardMaterial color="#061915" roughness={0.4} />
                </mesh>
              </>
            )}
            {table.capacity >= 4 && (
              <>
                {/* Chair 3 */}
                <mesh position={[0, 0.12, -0.45]} castShadow>
                  <cylinderGeometry args={[0.12, 0.12, 0.3, 16]} />
                  <meshStandardMaterial color="#061915" roughness={0.4} />
                </mesh>
                {/* Chair 4 */}
                <mesh position={[0, 0.12, 0.45]} castShadow>
                  <cylinderGeometry args={[0.12, 0.12, 0.3, 16]} />
                  <meshStandardMaterial color="#061915" roughness={0.4} />
                </mesh>
              </>
            )}

            {/* Floating Table ID Badge above Table top */}
            <group position={[0, 0.8, 0]}>
              <mesh>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshStandardMaterial color="#0c2a23" roughness={0.1} />
              </mesh>
              <mesh>
                <torusGeometry args={[0.075, 0.008, 8, 16]} />
                <meshBasicMaterial color="#cfa670" />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
}
