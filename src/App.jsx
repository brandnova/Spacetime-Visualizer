// src/App.jsx
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import ParticleField from './components/ParticleField';
import MassiveObject from './components/MassiveObject';
import Controls from './components/Controls';
import { CONFIG, OBJECT_PRESETS, GRAVITATIONAL_MODELS, PERFORMANCE } from './config/constants';

function Scene({ objects }) {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />
      
      {/* Stars background for depth */}
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* The particle lattice */}
      <ParticleField objects={objects} />
      
      {/* The massive objects */}
      {objects.map((obj) => (
        <MassiveObject key={obj.id} object={obj} />
      ))}
      
      {/* Camera controls */}
      <OrbitControls 
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={50}
      />
    </>
  );
}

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
      falloffPower: 2
    }
  ]);
  const [selectedObjectId, setSelectedObjectId] = useState(1);
  const [nextId, setNextId] = useState(2);
  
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
      falloffPower: model.falloffPower
    };
    
    setObjects([...objects, newObject]);
    setSelectedObjectId(nextId);
    setNextId(nextId + 1);
  };
  
  const handleDeleteObject = (id) => {
    const newObjects = objects.filter(obj => obj.id !== id);
    setObjects(newObjects);
    
    // Select another object if the deleted one was selected
    if (selectedObjectId === id && newObjects.length > 0) {
      setSelectedObjectId(newObjects[0].id);
    } else if (newObjects.length === 0) {
      setSelectedObjectId(null);
    }
  };
  
  const handleUpdateObject = (id, updates) => {
    setObjects(objects.map(obj => 
      obj.id === id ? { ...obj, ...updates } : obj
    ));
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
        <Scene objects={objects} />
      </Canvas>
      
      <Controls
        objects={objects}
        selectedObjectId={selectedObjectId}
        onSelectObject={handleSelectObject}
        onAddObject={handleAddObject}
        onDeleteObject={handleDeleteObject}
        onUpdateObject={handleUpdateObject}
      />
    </div>
  );
}