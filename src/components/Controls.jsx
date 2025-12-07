// src/components/Controls.jsx
import { useState } from 'react';
import { CONFIG, GRAVITATIONAL_MODELS, OBJECT_PRESETS, PERFORMANCE, ORBITAL_PRESETS } from '../config/constants';
import ObjectList from './ObjectList';
import InfoPanel from './InfoPanel';

export default function Controls({ 
  objects,
  selectedObjectId,
  onSelectObject,
  onAddObject,
  onDeleteObject,
  onUpdateObject,
  onLoadOrbitalPreset
}) {
  const [activeTab, setActiveTab] = useState('objects');
  
  const selectedObject = objects.find(obj => obj.id === selectedObjectId);
  
  // Tab button style
  const tabStyle = (tabName) => ({
    flex: 1,
    padding: '10px',
    background: activeTab === tabName ? '#ff6b6b' : 'rgba(255, 255, 255, 0.05)',
    border: 'none',
    borderBottom: activeTab === tabName ? '2px solid #ff6b6b' : '2px solid transparent',
    color: activeTab === tabName ? '#fff' : '#aaa',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: activeTab === tabName ? 'bold' : 'normal',
    transition: 'all 0.2s',
    fontFamily: 'monospace'
  });

  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      background: 'rgba(0, 0, 0, 0.85)',
      borderRadius: '10px',
      color: '#f5f5f0',
      fontFamily: 'monospace',
      width: '350px',
      maxHeight: '90vh',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Header */}
      <h2 style={{ 
        margin: '0', 
        padding: '15px 20px',
        fontSize: '16px', 
        color: '#ff6b6b',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        Spacetime Visualizer
      </h2>
      
      {/* Tabs */}
      <div style={{ 
        display: 'flex',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <button 
          style={tabStyle('objects')}
          onClick={() => setActiveTab('objects')}
          onMouseEnter={(e) => {
            if (activeTab !== 'objects') {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'objects') {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }
          }}
        >
          Objects
        </button>
        <button 
          style={tabStyle('physics')}
          onClick={() => setActiveTab('physics')}
          onMouseEnter={(e) => {
            if (activeTab !== 'physics') {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'physics') {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }
          }}
        >
          Physics
        </button>
        <button 
          style={tabStyle('info')}
          onClick={() => setActiveTab('info')}
          onMouseEnter={(e) => {
            if (activeTab !== 'info') {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            }
          }}
          onMouseLeave={(e) => {
            if (activeTab !== 'info') {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }
          }}
        >
          Info
        </button>
      </div>
      
      {/* Tab Content */}
      <div style={{ 
        padding: '15px 20px',
        overflowY: 'auto',
        flex: 1
      }}>
        {activeTab === 'objects' && (
          <ObjectsTab
            objects={objects}
            selectedObject={selectedObject}
            selectedObjectId={selectedObjectId}
            onSelectObject={onSelectObject}
            onAddObject={onAddObject}
            onDeleteObject={onDeleteObject}
            onUpdateObject={onUpdateObject}
            onLoadOrbitalPreset={onLoadOrbitalPreset}
          />
        )}
        
        {activeTab === 'physics' && (
          <PhysicsTab objects={objects} />
        )}
        
        {activeTab === 'info' && (
          <InfoPanel />
        )}
      </div>
    </div>
  );
}

// Objects Tab Component
function ObjectsTab({ 
  objects, 
  selectedObject, 
  selectedObjectId,
  onSelectObject, 
  onAddObject, 
  onDeleteObject,
  onUpdateObject,
  onLoadOrbitalPreset
}) {
  const [showPresets, setShowPresets] = useState(false);
  const [showOrbitalPresets, setShowOrbitalPresets] = useState(false);
  
  const handleAddPreset = (presetKey) => {
    onAddObject(presetKey);
    setShowPresets(false);
  };
  
  const handleLoadOrbitalPreset = (presetKey) => {
    onLoadOrbitalPreset(presetKey);
    setShowOrbitalPresets(false);
  };

  return (
    <>
      <h3 style={{ fontSize: '14px', marginTop: '0', marginBottom: '10px', color: '#aaa' }}>
        Objects ({objects.length}/{PERFORMANCE.MAX_OBJECTS})
      </h3>
      
      <ObjectList
        objects={objects}
        selectedId={selectedObjectId}
        onSelect={onSelectObject}
        onDelete={onDeleteObject}
      />
      
      {/* Add Object Button */}
      <div style={{ position: 'relative' }}>
        <button
          onClick={() => setShowPresets(!showPresets)}
          disabled={objects.length >= PERFORMANCE.MAX_OBJECTS}
          style={{
            width: '100%',
            padding: '12px',
            background: objects.length >= PERFORMANCE.MAX_OBJECTS 
              ? 'rgba(100, 100, 100, 0.3)' 
              : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '6px',
            color: '#fff',
            cursor: objects.length >= PERFORMANCE.MAX_OBJECTS ? 'not-allowed' : 'pointer',
            fontSize: '13px',
            fontWeight: 'bold',
            transition: 'all 0.2s',
            marginBottom: '15px'
          }}
        >
          + Add Object
        </button>
        
        {/* Preset Dropdown */}
        {showPresets && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(20, 20, 20, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '6px',
            marginTop: '5px',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
          }}>
            {Object.entries(OBJECT_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                onClick={() => handleAddPreset(key)}
                style={{
                  width: '100%',
                  padding: '10px 15px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#f5f5f0',
                  cursor: 'pointer',
                  fontSize: '12px',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <div style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: preset.color,
                  boxShadow: `0 0 8px ${preset.color}`
                }} />
                <span>{preset.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Load Orbital Preset Button */}
      <div style={{ position: 'relative', marginBottom: '15px' }}>
        <button
          onClick={() => setShowOrbitalPresets(!showOrbitalPresets)}
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #FF9800 0%, #FF5722 100%)',
            border: 'none',
            borderRadius: '6px',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 'bold',
            transition: 'all 0.2s'
          }}
        >
          🌍 Load Orbital Preset
        </button>
        
        {/* Orbital Preset Dropdown */}
        {showOrbitalPresets && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(20, 20, 20, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '6px',
            marginTop: '5px',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
          }}>
            {Object.entries(ORBITAL_PRESETS).map(([key, preset]) => (
              <button
                key={key}
                onClick={() => handleLoadOrbitalPreset(key)}
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#f5f5f0',
                  cursor: 'pointer',
                  fontSize: '12px',
                  textAlign: 'left',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{preset.name}</div>
                <div style={{ fontSize: '10px', color: '#888' }}>{preset.description}</div>
              </button>
            ))}
          </div>
        )}
      </div>
      
      {/* Selected Object Controls */}
      {selectedObject && (
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '15px'
        }}>
          <h3 style={{ fontSize: '14px', marginTop: '0', marginBottom: '15px', color: '#aaa' }}>
            Edit: {selectedObject.name}
          </h3>
          
          {/* Position Controls */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px' }}>
              X: {selectedObject.position[0].toFixed(2)}
              <input
                type="range"
                min={-CONFIG.latticeSize / 2}
                max={CONFIG.latticeSize / 2}
                step={0.1}
                value={selectedObject.position[0]}
                onChange={(e) => onUpdateObject(selectedObject.id, {
                  position: [parseFloat(e.target.value), selectedObject.position[1], selectedObject.position[2]]
                })}
                style={{ width: '100%', marginTop: '4px' }}
              />
            </label>
            
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px' }}>
              Y: {selectedObject.position[1].toFixed(2)}
              <input
                type="range"
                min={-CONFIG.latticeSize / 2}
                max={CONFIG.latticeSize / 2}
                step={0.1}
                value={selectedObject.position[1]}
                onChange={(e) => onUpdateObject(selectedObject.id, {
                  position: [selectedObject.position[0], parseFloat(e.target.value), selectedObject.position[2]]
                })}
                style={{ width: '100%', marginTop: '4px' }}
              />
            </label>
            
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px' }}>
              Z: {selectedObject.position[2].toFixed(2)}
              <input
                type="range"
                min={-CONFIG.latticeSize / 2}
                max={CONFIG.latticeSize / 2}
                step={0.1}
                value={selectedObject.position[2]}
                onChange={(e) => onUpdateObject(selectedObject.id, {
                  position: [selectedObject.position[0], selectedObject.position[1], parseFloat(e.target.value)]
                })}
                style={{ width: '100%', marginTop: '4px' }}
              />
            </label>
          </div>
          
          {/* Mass Control */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '12px' }}>
              Mass: {selectedObject.mass.toFixed(0)} units
              <input
                type="range"
                min={CONFIG.minMass}
                max={CONFIG.maxMass}
                step={10}
                value={selectedObject.mass}
                onChange={(e) => onUpdateObject(selectedObject.id, {
                  mass: parseFloat(e.target.value)
                })}
                style={{ width: '100%', marginTop: '4px' }}
              />
            </label>
          </div>
          
          {/* Gravitational Constant */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '12px' }}>
              G Constant: {selectedObject.gravitationalConstant.toFixed(2)}
              <input
                type="range"
                min={CONFIG.minGravitationalConstant}
                max={CONFIG.maxGravitationalConstant}
                step={0.05}
                value={selectedObject.gravitationalConstant}
                onChange={(e) => onUpdateObject(selectedObject.id, {
                  gravitationalConstant: parseFloat(e.target.value)
                })}
                style={{ width: '100%', marginTop: '4px' }}
              />
            </label>
          </div>
          
          {/* Gravitational Model */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '12px', marginBottom: '5px' }}>
              Gravitational Model:
            </label>
            <select
              value={selectedObject.model}
              onChange={(e) => {
                const modelKey = e.target.value;
                onUpdateObject(selectedObject.id, {
                  model: modelKey,
                  falloffPower: GRAVITATIONAL_MODELS[modelKey].falloffPower
                });
              }}
              style={{
                width: '100%',
                padding: '8px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '4px',
                color: '#f5f5f0',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {Object.entries(GRAVITATIONAL_MODELS).map(([key, model]) => (
                <option key={key} value={key} style={{ background: '#1a1a1a' }}>
                  {model.name}
                </option>
              ))}
            </select>
            <div style={{ fontSize: '11px', color: '#888', marginTop: '5px' }}>
              {GRAVITATIONAL_MODELS[selectedObject.model]?.description}
            </div>
          </div>
          
          {/* Orbital Controls */}
          <div style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '15px',
            marginTop: '15px'
          }}>
            <h4 style={{ fontSize: '13px', marginTop: '0', marginBottom: '10px', color: '#FF9800' }}>
              🌍 Orbital Mechanics
            </h4>
            
            {/* Enable Orbit Toggle */}
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '12px' }}>
                <input
                  type="checkbox"
                  checked={selectedObject.isOrbiting || false}
                  onChange={(e) => {
                    const isEnabled = e.target.checked;
                    onUpdateObject(selectedObject.id, {
                      isOrbiting: isEnabled,
                      orbitCenter: isEnabled && objects.length > 1 ? objects.find(o => o.id !== selectedObject.id)?.id : null
                    });
                  }}
                  style={{ cursor: 'pointer' }}
                />
                <span>Enable Orbit</span>
              </label>
            </div>
            
            {/* Orbital Configuration (shown when orbit is enabled) */}
            {selectedObject.isOrbiting && (
              <>
                {/* Orbit Center Selector */}
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '12px', marginBottom: '5px' }}>
                    Orbit Center:
                  </label>
                  <select
                    value={selectedObject.orbitCenter || ''}
                    onChange={(e) => {
                      const centerId = parseInt(e.target.value);
                      onUpdateObject(selectedObject.id, {
                        orbitCenter: centerId
                      });
                    }}
                    style={{
                      width: '100%',
                      padding: '8px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '4px',
                      color: '#f5f5f0',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="" style={{ background: '#1a1a1a' }}>Select object...</option>
                    {objects.filter(obj => obj.id !== selectedObject.id).map(obj => (
                      <option key={obj.id} value={obj.id} style={{ background: '#1a1a1a' }}>
                        {obj.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                {/* Orbit Radius */}
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '12px' }}>
                    Orbit Radius: {(selectedObject.orbitRadius || 0).toFixed(2)} units
                    <input
                      type="range"
                      min="0.5"
                      max="15"
                      step="0.1"
                      value={selectedObject.orbitRadius || 0}
                      onChange={(e) => onUpdateObject(selectedObject.id, {
                        orbitRadius: parseFloat(e.target.value)
                      })}
                      style={{ width: '100%', marginTop: '4px' }}
                    />
                  </label>
                </div>
                
                {/* Orbit Speed */}
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontSize: '12px' }}>
                    Orbit Speed: {(selectedObject.orbitSpeed || 1.0).toFixed(1)}x
                    <input
                      type="range"
                      min="0.1"
                      max="5"
                      step="0.1"
                      value={selectedObject.orbitSpeed || 1.0}
                      onChange={(e) => onUpdateObject(selectedObject.id, {
                        orbitSpeed: parseFloat(e.target.value)
                      })}
                      style={{ width: '100%', marginTop: '4px' }}
                    />
                  </label>
                  <div style={{ fontSize: '11px', color: '#888', marginTop: '5px' }}>
                    1.0x = realistic orbital velocity
                  </div>
                </div>
                
                {/* Orbit Direction */}
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '12px' }}>
                    <input
                      type="checkbox"
                      checked={selectedObject.orbitClockwise || false}
                      onChange={(e) => onUpdateObject(selectedObject.id, {
                        orbitClockwise: e.target.checked
                      })}
                      style={{ cursor: 'pointer' }}
                    />
                    <span>Clockwise Orbit</span>
                  </label>
                </div>
                
                {/* Show Trajectory */}
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '12px' }}>
                    <input
                      type="checkbox"
                      checked={selectedObject.showOrbitPath !== false}
                      onChange={(e) => onUpdateObject(selectedObject.id, {
                        showOrbitPath: e.target.checked
                      })}
                      style={{ cursor: 'pointer' }}
                    />
                    <span>Show Orbit Path</span>
                  </label>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

// Physics Tab Component
function PhysicsTab({ objects }) {
  // Calculate global metrics
  const totalMass = objects.reduce((sum, obj) => sum + obj.mass, 0);
  const avgGravitationalConstant = objects.length > 0
    ? objects.reduce((sum, obj) => sum + obj.gravitationalConstant, 0) / objects.length
    : 0;
  
  return (
    <>
      <h3 style={{ fontSize: '14px', marginTop: '0', marginBottom: '15px', color: '#aaa' }}>
        Global Physics Metrics
      </h3>
      
      <div style={{ fontSize: '12px', lineHeight: '1.8' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginBottom: '10px',
          padding: '10px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px'
        }}>
          <span>Total Objects:</span>
          <span style={{ color: '#4CAF50', fontWeight: 'bold' }}>
            {objects.length}
          </span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginBottom: '10px',
          padding: '10px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px'
        }}>
          <span>Total Mass:</span>
          <span style={{ color: '#FF9800', fontWeight: 'bold' }}>
            {totalMass.toFixed(0)} units
          </span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginBottom: '10px',
          padding: '10px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px'
        }}>
          <span>Avg. G Constant:</span>
          <span style={{ color: '#2196F3', fontWeight: 'bold' }}>
            {avgGravitationalConstant.toFixed(2)}
          </span>
        </div>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginBottom: '10px',
          padding: '10px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '4px'
        }}>
          <span>Particles:</span>
          <span style={{ color: '#9C27B0', fontWeight: 'bold' }}>
            ~46,000
          </span>
        </div>
      </div>
      
      <div style={{
        marginTop: '20px',
        padding: '15px',
        background: 'rgba(76, 175, 80, 0.1)',
        border: '1px solid rgba(76, 175, 80, 0.3)',
        borderRadius: '6px',
        fontSize: '11px',
        color: '#aaa'
      }}>
        <strong style={{ color: '#4CAF50' }}>💡 Tip:</strong> Multiple objects use gravitational 
        superposition - each particle's displacement is the vector sum of forces from all objects.
      </div>
    </>
  );
}