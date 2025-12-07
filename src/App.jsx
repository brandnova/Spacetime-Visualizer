// src/App.jsx
import { useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import ParticleField from './components/ParticleField';
import MassiveObject from './components/MassiveObject';
import OrbitPath from './components/OrbitPath';
import Controls from './components/Controls';
import Scene from './components/Scene';
import { CONFIG, OBJECT_PRESETS, GRAVITATIONAL_MODELS, PERFORMANCE, ORBITAL_PRESETS } from './config/constants';
import { calculateInitialOrbitAngle, calculateDistance } from './utils/orbital';

export default function App() {
  const [objects, setObjects] = useState([
    {
      id: 1,
      name: 'Earth',
      position: [0, 0, 0],
      mass: 100,
      gravitationalConstant: 0.5,
      color: '#4A90E2',
      radius: 0.5,
      model: 'INVERSE_SQUARE',
      falloffPower: 2,
      isOrbiting: false,
      orbitCenter: null,
      orbitRadius: 0,
      orbitSpeed: 1.0,
      orbitAngle: 0,
      orbitClockwise: false,
      showOrbitPath: true
    }
  ]);
  const [selectedObjectId, setSelectedObjectId] = useState(1);
  const [nextId, setNextId] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);
  const [timeSpeed, setTimeSpeed] = useState(1.0);
  const [quality, setQuality] = useState('LOW'); // Start with LOW for better performance
  
  const handleAddObject = (presetKey) => {
    if (objects.length >= PERFORMANCE.MAX_OBJECTS) return;
    
    const preset = OBJECT_PRESETS[presetKey];
    const model = GRAVITATIONAL_MODELS[preset.model];
    
    const newObject = {
      id: nextId,
      name: `${preset.name} ${nextId}`,
      position: [
        Math.random() * 6 - 3,
        Math.random() * 6 - 3,
        Math.random() * 6 - 3
      ],
      mass: preset.mass,
      gravitationalConstant: preset.gravitationalConstant,
      color: preset.color,
      radius: preset.radius,
      model: preset.model,
      falloffPower: model.falloffPower,
      isOrbiting: false,
      orbitCenter: null,
      orbitRadius: 0,
      orbitSpeed: 1.0,
      orbitAngle: 0,
      orbitClockwise: false,
      showOrbitPath: true
    };
    
    setObjects([...objects, newObject]);
    setSelectedObjectId(nextId);
    setNextId(nextId + 1);
  };
  
  const handleLoadOrbitalPreset = (presetKey) => {
    const preset = ORBITAL_PRESETS[presetKey];
    if (!preset) return;
    
    // First pass: Create all objects without orbital configuration
    const newObjects = preset.objects.map((objConfig, index) => {
      const objPreset = OBJECT_PRESETS[objConfig.preset];
      const model = GRAVITATIONAL_MODELS[objPreset.model];
      
      return {
        id: nextId + index,
        name: `${objPreset.name}`,
        position: [...objConfig.position], // Clone array
        mass: objPreset.mass,
        gravitationalConstant: objPreset.gravitationalConstant,
        color: objPreset.color,
        radius: objPreset.radius,
        model: objPreset.model,
        falloffPower: model.falloffPower,
        isOrbiting: false,
        orbitCenter: null,
        orbitRadius: 0,
        orbitSpeed: 1.0,
        orbitAngle: 0,
        orbitClockwise: false,
        showOrbitPath: true
      };
    });
    
    // Second pass: Apply orbital configurations now that all objects exist
    preset.objects.forEach((objConfig, index) => {
      if (objConfig.orbit && objConfig.orbit.enabled) {
        const obj = newObjects[index];
        
        // Check if orbiting around a barycenter (fixed point) or another object
        if (objConfig.orbit.barycenter) {
          // Orbit around fixed barycenter point
          obj.isOrbiting = true;
          obj.orbitCenter = 'barycenter'; // Special marker
          obj.orbitBarycenter = objConfig.orbit.barycenter;
          obj.orbitRadius = objConfig.orbit.radius;
          obj.orbitSpeed = objConfig.orbit.speed;
          obj.orbitClockwise = objConfig.orbit.clockwise;
          obj.orbitAngle = calculateInitialOrbitAngle(obj.position, objConfig.orbit.barycenter);
        } else if (objConfig.orbit.centerIndex !== null && objConfig.orbit.centerIndex !== undefined) {
          // Orbit around another object
          const centerObj = newObjects[objConfig.orbit.centerIndex];
          
          if (centerObj) {
            obj.isOrbiting = true;
            obj.orbitCenter = centerObj.id;
            obj.orbitRadius = objConfig.orbit.radius;
            obj.orbitSpeed = objConfig.orbit.speed;
            obj.orbitClockwise = objConfig.orbit.clockwise;
            obj.orbitAngle = calculateInitialOrbitAngle(obj.position, centerObj.position);
          }
        }
      }
    });
    
    setObjects(newObjects);
    setSelectedObjectId(newObjects[0]?.id || null);
    setNextId(nextId + newObjects.length);
  };
  
  const handleDeleteObject = (id) => {
    const newObjects = objects.filter(obj => obj.id !== id);
    
    // Stop orbits for objects that were orbiting the deleted object
    const updatedObjects = newObjects.map(obj => {
      if (obj.orbitCenter === id) {
        return {
          ...obj,
          isOrbiting: false,
          orbitCenter: null
        };
      }
      return obj;
    });
    
    setObjects(updatedObjects);
    
    // Select another object if the deleted one was selected
    if (selectedObjectId === id && updatedObjects.length > 0) {
      setSelectedObjectId(updatedObjects[0].id);
    } else if (updatedObjects.length === 0) {
      setSelectedObjectId(null);
    }
  };
  
  const handleUpdateObject = (id, updates) => {
    setObjects(objects.map(obj => {
      if (obj.id !== id) return obj;
      
      const updated = { ...obj, ...updates };
      
      // If enabling orbit, calculate initial angle
      if (updates.isOrbiting && !obj.isOrbiting && updates.orbitCenter) {
        const centerObj = objects.find(o => o.id === updates.orbitCenter);
        if (centerObj) {
          updated.orbitAngle = calculateInitialOrbitAngle(obj.position, centerObj.position);
          // Auto-calculate radius if not provided
          if (!updates.orbitRadius) {
            updated.orbitRadius = calculateDistance(obj.position, centerObj.position);
          }
        }
      }
      
      return updated;
    }));
  };
  
  const handleSelectObject = (id) => {
    setSelectedObjectId(id);
  };
  
  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      <Canvas
        camera={{ 
          position: CONFIG.initialCameraPosition,
          fov: 60
        }}
        style={{ background: CONFIG.backgroundColor }}
      >
        <Scene 
          objects={objects}
          isPlaying={isPlaying}
          timeSpeed={timeSpeed}
          quality={quality}
        />
      </Canvas>
      
      <Controls
        objects={objects}
        selectedObjectId={selectedObjectId}
        onSelectObject={handleSelectObject}
        onAddObject={handleAddObject}
        onDeleteObject={handleDeleteObject}
        onUpdateObject={handleUpdateObject}
        onLoadOrbitalPreset={handleLoadOrbitalPreset}
      />
      
      {/* Animation Controls */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(0, 0, 0, 0.85)',
        padding: '15px 25px',
        borderRadius: '30px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Play/Pause Button */}
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            background: isPlaying ? '#ff6b6b' : '#4CAF50',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
            fontSize: '16px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        
        {/* Speed Control */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: '#aaa', fontSize: '12px', minWidth: '50px' }}>
            Speed: {timeSpeed.toFixed(1)}x
          </span>
          <input
            type="range"
            min="0.1"
            max="10"
            step="0.1"
            value={timeSpeed}
            onChange={(e) => setTimeSpeed(parseFloat(e.target.value))}
            style={{ width: '120px' }}
          />
        </div>
        
        {/* Quality Control */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderLeft: '1px solid rgba(255,255,255,0.2)', paddingLeft: '20px' }}>
          <span style={{ color: '#aaa', fontSize: '12px' }}>Quality:</span>
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            style={{
              padding: '6px 10px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '4px',
              color: '#f5f5f0',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            {Object.entries(CONFIG.qualityPresets).map(([key, preset]) => (
              <option key={key} value={key} style={{ background: '#1a1a1a' }}>
                {preset.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}