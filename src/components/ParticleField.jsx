// src/components/ParticleField.jsx
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { CONFIG } from '../config/constants';
import { calculateSuperposition } from '../utils/gravity';

export default function ParticleField({ objectsRef, quality = 'MEDIUM' }) {
  const meshRef = useRef();
  
  // Get quality settings
  const qualitySettings = CONFIG.qualityPresets[quality] || CONFIG.qualityPresets.MEDIUM;
  
  // Pre-calculate color lookup table for performance
  const colorLookup = useMemo(() => {
    const { colorGradient } = CONFIG;
    if (!colorGradient.enabled) {
      return null;
    }
    
    const hexToRgb = (hex) => {
      const r = parseInt(hex.slice(1, 3), 16) / 255;
      const g = parseInt(hex.slice(3, 5), 16) / 255;
      const b = parseInt(hex.slice(5, 7), 16) / 255;
      return [r, g, b];
    };
    
    const minColor = hexToRgb(colorGradient.minColor);
    const midColor = hexToRgb(colorGradient.midColor);
    const maxColor = hexToRgb(colorGradient.maxColor);
    
    // Pre-calculate 100 color steps
    const steps = 100;
    const lookup = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      if (t < 0.5) {
        const localT = t * 2;
        lookup.push([
          minColor[0] + (midColor[0] - minColor[0]) * localT,
          minColor[1] + (midColor[1] - minColor[1]) * localT,
          minColor[2] + (midColor[2] - minColor[2]) * localT
        ]);
      } else {
        const localT = (t - 0.5) * 2;
        lookup.push([
          midColor[0] + (maxColor[0] - midColor[0]) * localT,
          midColor[1] + (maxColor[1] - midColor[1]) * localT,
          midColor[2] + (maxColor[2] - midColor[2]) * localT
        ]);
      }
    }
    return lookup;
  }, []);
  
  // Generate initial particle positions in a cubic lattice
  const { positions, colors, particleCount } = useMemo(() => {
    const positions = [];
    const colors = [];
    const { latticeSize, particleSpacing } = qualitySettings;
    const halfSize = latticeSize / 2;
    
    // Create cubic grid
    for (let x = -halfSize; x <= halfSize; x += particleSpacing) {
      for (let y = -halfSize; y <= halfSize; y += particleSpacing) {
        for (let z = -halfSize; z <= halfSize; z += particleSpacing) {
          positions.push(x, y, z);
          // Initialize with brighter base color
          colors.push(0.4, 0.7, 1.0); // RGB for #66B3FF (brighter blue)
        }
      }
    }
    
    return {
      positions: new Float32Array(positions),
      colors: new Float32Array(colors),
      particleCount: positions.length / 3
    };
  }, [quality]); // Regenerate when quality changes
  
  // Store original positions for calculating displacement
  const originalPositions = useMemo(() => positions.slice(), [positions]);
  
  // Frame skip for performance (update every N frames based on quality)
  const frameCountRef = useRef(0);
  const updateInterval = quality === 'VERY_LOW' ? 3 : quality === 'LOW' ? 2 : 1;
  
  // Update particle positions and colors based on gravitational warping
  useFrame(() => {
    if (!meshRef.current) return;
    
    // Frame skipping for performance
    frameCountRef.current++;
    if (frameCountRef.current % updateInterval !== 0) return;
    
    const objects = objectsRef?.current || [];
    if (objects.length === 0) return;
    
    const positionAttribute = meshRef.current.geometry.attributes.position;
    const colorAttribute = meshRef.current.geometry.attributes.color;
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
      
      // Update color based on displacement (using lookup table)
      if (colorLookup) {
        const displacementMag = Math.sqrt(
          displacement[0] * displacement[0] +
          displacement[1] * displacement[1] +
          displacement[2] * displacement[2]
        );
        const t = Math.min(displacementMag / maxDisplacement, 1);
        const index = Math.floor(t * 100);
        const [r, g, b] = colorLookup[index];
        colorAttribute.setXYZ(i, r, g, b);
      }
    }
    
    positionAttribute.needsUpdate = true;
    if (colorLookup) {
      colorAttribute.needsUpdate = true;
    }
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
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={qualitySettings.particleSize}
        vertexColors={true}
        sizeAttenuation={true}
        transparent={false}
        opacity={1.0}
      />
    </points>
  );
}