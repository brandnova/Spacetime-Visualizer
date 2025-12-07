// src/components/Scene.jsx
import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import ParticleField from './ParticleField';
import MassiveObject from './MassiveObject';
import OrbitPath from './OrbitPath';
import { updateOrbitalPosition } from '../utils/orbital';

export default function Scene({ objects, isPlaying, timeSpeed, quality }) {
  const objectsRef = useRef(objects);
  const meshRefsRef = useRef({});
  
  // Update objects ref when props change
  useEffect(() => {
    objectsRef.current = objects.map(obj => ({
      ...obj,
      position: [...obj.position] // Clone position array
    }));
  }, [objects]);
  
  // Animation loop for orbital motion with fixed timestep for smoothness
  useFrame((state, delta) => {
    if (!isPlaying) {
      return;
    }
    
    // Use fixed timestep for smooth animations (capped at 60fps equivalent)
    const fixedDelta = Math.min(delta, 1/60) * timeSpeed;
    
    // Update orbiting objects
    objectsRef.current.forEach((obj) => {
      if (!obj.isOrbiting) return;
      
      const newPosition = updateOrbitalPosition(obj, objectsRef.current, fixedDelta);
      
      // Calculate angular velocity for smooth rotation
      const centerObj = obj.orbitCenter === 'barycenter' 
        ? { mass: obj.mass * 2, gravitationalConstant: obj.gravitationalConstant }
        : objectsRef.current.find(o => o.id === obj.orbitCenter);
      
      if (centerObj) {
        const velocity = Math.sqrt((centerObj.gravitationalConstant * centerObj.mass) / obj.orbitRadius);
        const angularVelocity = velocity / obj.orbitRadius;
        const direction = obj.orbitClockwise ? -1 : 1;
        const newAngle = obj.orbitAngle + (angularVelocity * fixedDelta * obj.orbitSpeed * direction);
        
        // Update object position and angle
        obj.position = newPosition;
        obj.orbitAngle = newAngle;
        
        // Update mesh position directly for smooth rendering
        const meshRef = meshRefsRef.current[obj.id];
        if (meshRef) {
          meshRef.position.set(newPosition[0], newPosition[1], newPosition[2]);
        }
      }
    });
  });
  
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />
      
      {/* Stars background for depth - reduced count for less distraction */}
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      
      {/* The particle lattice */}
      <ParticleField key={quality} objectsRef={objectsRef} quality={quality} />
      
      {/* Orbital paths - use objects for visibility, objectsRef for positions */}
      {objects.map((obj) => {
        if (!obj.isOrbiting || obj.showOrbitPath === false) return null;
        
        // Get live position from objectsRef
        const liveObj = objectsRef.current.find(o => o.id === obj.id);
        if (!liveObj) return null;
        
        // Determine center position (barycenter or object)
        let centerPosition;
        if (liveObj.orbitCenter === 'barycenter' && liveObj.orbitBarycenter) {
          centerPosition = liveObj.orbitBarycenter;
        } else {
          const centerObj = objectsRef.current.find(o => o.id === liveObj.orbitCenter);
          if (!centerObj) return null;
          centerPosition = centerObj.position; // Use live position from ref
        }
        
        return (
          <OrbitPath
            key={`orbit-${obj.id}`}
            center={centerPosition}
            radius={liveObj.orbitRadius}
            color={obj.color}
            opacity={0.3}
            visible={true}
          />
        );
      })}
      
      {/* The massive objects */}
      {objects.map((obj) => (
        <MassiveObject 
          key={obj.id} 
          object={obj}
          meshRef={(ref) => {
            if (ref) meshRefsRef.current[obj.id] = ref;
          }}
        />
      ))}
      
      {/* Camera controls - enhanced zoom range */}
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={2}
        maxDistance={100}
      />
    </>
  );
}
