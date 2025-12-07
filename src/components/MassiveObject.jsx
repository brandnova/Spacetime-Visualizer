// src/components/MassiveObject.jsx
import { useRef, useEffect } from 'react';
import { CONFIG } from '../config/constants';

export default function MassiveObject({ object, meshRef }) {
  const { position, mass, color, radius } = object;
  const localMeshRef = useRef();
  
  // Pass ref to parent if callback provided
  useEffect(() => {
    if (meshRef && localMeshRef.current) {
      meshRef(localMeshRef.current);
    }
  }, [meshRef]);
  
  // Scale visual size based on mass for better feedback
  const visualRadius = (radius || CONFIG.objectRadius) * (1 + mass / 1000);
  
  return (
    <mesh ref={localMeshRef} position={position}>
      <sphereGeometry args={[visualRadius, 32, 32]} />
      <meshStandardMaterial
        color={color || CONFIG.objectColor}
        emissive={color || CONFIG.objectColor}
        emissiveIntensity={0.3}
        metalness={0.8}
        roughness={0.2}
      />
      
      {/* Outer glow effect */}
      <mesh scale={1.2}>
        <sphereGeometry args={[visualRadius, 32, 32]} />
        <meshBasicMaterial
          color={color || CONFIG.objectColor}
          transparent={true}
          opacity={0.1}
        />
      </mesh>
    </mesh>
  );
}