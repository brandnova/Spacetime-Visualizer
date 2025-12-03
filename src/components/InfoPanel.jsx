// src/components/InfoPanel.jsx

export default function InfoPanel() {
  return (
    <div style={{ 
      padding: '15px',
      color: '#f5f5f0',
      fontSize: '13px',
      lineHeight: '1.6',
      maxHeight: '500px',
      overflowY: 'auto'
    }}>
      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#ff6b6b', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          🎮 Controls
        </h3>
        <ul style={{ margin: '0', paddingLeft: '20px' }}>
          <li><strong>Mouse Drag:</strong> Rotate the camera view</li>
          <li><strong>Mouse Wheel:</strong> Zoom in/out</li>
          <li><strong>Right Click + Drag:</strong> Pan the view</li>
          <li><strong>Sliders:</strong> Adjust object properties in real-time</li>
        </ul>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#4CAF50', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          🌌 What is This?
        </h3>
        <p style={{ margin: '0 0 10px 0' }}>
          This is an interactive 3D visualization of <strong>gravitational warping of spacetime</strong>. 
          Instead of the traditional 2D "rubber sheet" analogy, this shows how massive objects 
          warp a 3D field of particles in real-time.
        </p>
        <p style={{ margin: '0' }}>
          Each particle represents a point in spacetime. When you add a massive object, 
          particles are pulled toward it, visualizing how gravity curves space.
        </p>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#2196F3', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          🔬 The Physics
        </h3>
        <p style={{ margin: '0 0 10px 0' }}>
          The visualization uses <strong>Newton's law of universal gravitation</strong>:
        </p>
        <div style={{ 
          background: 'rgba(255,255,255,0.05)', 
          padding: '10px', 
          borderRadius: '4px',
          fontFamily: 'monospace',
          textAlign: 'center',
          marginBottom: '10px'
        }}>
          F = (G × M) / r<sup>n</sup>
        </div>
        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '12px' }}>
          <li><strong>G:</strong> Gravitational constant (adjustable)</li>
          <li><strong>M:</strong> Mass of the object</li>
          <li><strong>r:</strong> Distance from the object</li>
          <li><strong>n:</strong> Falloff power (2 for inverse-square law)</li>
        </ul>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#FF9800', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          ✨ Features
        </h3>
        <ul style={{ margin: '0', paddingLeft: '20px' }}>
          <li>Add multiple gravitational objects</li>
          <li>Choose from presets (Earth, Sun, Black Hole, etc.)</li>
          <li>Different gravitational models (inverse square, cube, black hole)</li>
          <li>Real-time physics simulation with ~46,000 particles</li>
          <li>Adjustable mass, position, and gravitational strength</li>
          <li>Visual metrics showing influence radius and warp intensity</li>
        </ul>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#9C27B0', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          💡 Tips
        </h3>
        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '12px' }}>
          <li>Start with a single object to understand the basics</li>
          <li>Add multiple objects to see gravitational superposition</li>
          <li>Try different gravitational models to see how they differ</li>
          <li>Increase mass and G constant for more dramatic effects</li>
          <li>Move objects close together to see interaction effects</li>
          <li>Use presets for quick demonstrations</li>
        </ul>
      </section>

      <section>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#E91E63', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          ⚡ Performance
        </h3>
        <p style={{ margin: '0', fontSize: '12px', color: '#aaa' }}>
          This simulation calculates gravitational forces for ~46,000 particles every frame. 
          Performance may vary based on your device. If you experience lag, try reducing 
          the number of objects or closing other applications.
        </p>
      </section>
    </div>
  );
}
