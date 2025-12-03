// src/components/ParticleField.jsx
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { CONFIG, PERFORMANCE } from '../config/constants';
import { calculateSuperposition } from '../utils/gravity';

export default function ParticleField({ objects = [] }) {
  const meshRef = useRef();
  
  // Generate initial particle positions in a cubic lattice
  const { positions, particleCount } = useMemo(() => {
    const positions = [];
    const { latticeSize, particleSpacing } = CONFIG;
    const halfSize = latticeSize / 2;
    
    // Create cubic grid
    for (let x = -halfSize; x <= halfSize; x += particleSpacing) {
      for (let y = -halfSize; y <= halfSize; y += particleSpacing) {
        for (let z = -halfSize; z <= halfSize; z += particleSpacing) {
          positions.push(x, y, z);
        }
      }
    }
    
    return {
      positions: new Float32Array(positions),
      particleCount: positions.length / 3
    };
  }, []);
  
  // Store original positions for calculating displacement
  const originalPositions = useMemo(() => positions.slice(), [positions]);
  
  // Update particle positions based on gravitational warping from multiple objects
  useFrame(() => {
    if (!meshRef.current || objects.length === 0) return;
    
    const positionAttribute = meshRef.current.geometry.attributes.position;
    const { maxDisplacement } = CONFIG;
    
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Get original position
      const origX = originalPositions[i3];
      const origY = originalPositions[i3 + 1];
      const origZ = originalPositions[i3 + 2];
      
      // Calculate displacement from all objects using superposition
      const displacement = calculateSuperposition(
        [origX, origY, origZ],
        objects,
        maxDisplacement
      );
      
      // Apply displacement
      positionAttribute.setXYZ(
        i,
        origX + displacement[0],
        origY + displacement[1],
        origZ + displacement[2]
      );
    }
    
    positionAttribute.needsUpdate = true;
  });
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={CONFIG.particleSize}
        color={CONFIG.particleColor}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.8}
      />
    </points>
  );
}