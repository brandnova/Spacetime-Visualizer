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
          <li><strong>Mouse Wheel:</strong> Zoom in/out (2-100 units)</li>
          <li><strong>Right Click + Drag:</strong> Pan the view</li>
          <li><strong>Play/Pause:</strong> Control animation</li>
          <li><strong>Speed Slider:</strong> Adjust animation speed (0.1x - 10x)</li>
          <li><strong>Quality Selector:</strong> Choose performance level</li>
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
          particles are pulled toward it, visualizing how gravity curves space. Color gradients 
          (blue → orange → red) show field strength.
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
          <li><strong>G:</strong> Gravitational constant (0.1 - 10.0)</li>
          <li><strong>M:</strong> Mass of the object (10 - 2000)</li>
          <li><strong>r:</strong> Distance from the object</li>
          <li><strong>n:</strong> Falloff power (2 for inverse-square law)</li>
        </ul>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#00BCD4', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          🛸 Orbital Mechanics
        </h3>
        <p style={{ margin: '0 0 10px 0' }}>
          Objects can orbit around other objects or a common center (barycenter):
        </p>
        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '12px' }}>
          <li><strong>Enable Orbit:</strong> Toggle in object settings</li>
          <li><strong>Orbit Center:</strong> Select which object to orbit</li>
          <li><strong>Radius & Speed:</strong> Adjust orbital parameters</li>
          <li><strong>Direction:</strong> Clockwise or counter-clockwise</li>
          <li><strong>Show Path:</strong> Toggle orbit trajectory visibility</li>
          <li><strong>Nested Orbits:</strong> Moon → Earth → Sun supported!</li>
        </ul>
      </section>

      <section style={{ marginBottom: '20px' }}>
        <h3 style={{ 
          fontSize: '15px', 
          color: '#FFC107', 
          marginBottom: '10px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          paddingBottom: '5px'
        }}>
          ⚙️ Quality Settings
        </h3>
        <p style={{ margin: '0 0 10px 0' }}>
          Choose quality based on your device:
        </p>
        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '12px' }}>
          <li><strong>Very Low:</strong> ~11k particles (fastest, older devices)</li>
          <li><strong>Low:</strong> ~27k particles (smooth on all devices)</li>
          <li><strong>Medium:</strong> ~46k particles (balanced)</li>
          <li><strong>High:</strong> ~75k particles (modern devices)</li>
          <li><strong>Ultra:</strong> ~111k particles (high-end GPUs)</li>
        </ul>
        <p style={{ margin: '10px 0 0 0', fontSize: '12px', color: '#aaa' }}>
          Lower quality settings use frame skipping for better performance.
        </p>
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
          <li>Add multiple gravitational objects (up to 10)</li>
          <li>15+ object presets (Earth, Sun, Black Hole, Quasar, etc.)</li>
          <li>8+ orbital presets (Binary Stars, Jupiter System, Galaxy Center)</li>
          <li>Different gravitational models (inverse square, cube, black hole)</li>
          <li>Real-time physics with color-coded displacement</li>
          <li>Smooth 60fps animations with orbital mechanics</li>
          <li>Adjustable quality for all device types</li>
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
          <li>Try orbital presets to see complex systems in action</li>
          <li>Add a Quasar or Black Hole for extreme warping effects</li>
          <li>Increase mass and G constant for more dramatic visualization</li>
          <li>Use quality selector if experiencing lag</li>
          <li>Zoom in close (scroll) to see particle displacement details</li>
          <li>Load "Galaxy Center" to see a quasar with orbiting stars</li>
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
          This simulation uses a ref-based animation system with zero React re-renders during motion. 
          Particle calculations are optimized with color lookup tables and adaptive frame skipping. 
          If you experience lag, try a lower quality setting or reduce the number of objects.
        </p>
      </section>
    </div>
  );
}
