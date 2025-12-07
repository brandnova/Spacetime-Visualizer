// src/components/OrbitPath.jsx
import { useMemo } from 'react';
import { generateOrbitPath } from '../utils/orbital';

export default function OrbitPath({ center, radius, color, opacity = 0.3, visible = true }) {
  if (!visible || radius <= 0) return null;

  // Generate orbit path points
  const points = useMemo(() => {
    return generateOrbitPath(center, radius, 64);
  }, [center[0], center[1], center[2], radius]);

  return (
    <line>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color={color}
        transparent={true}
        opacity={opacity}
        linewidth={1}
      />
    </line>
  );
}
