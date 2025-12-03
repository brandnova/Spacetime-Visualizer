# Spacetime Visualizer

An interactive 3D visualization of gravitational warping of spacetime, reimagining the classic "rubber sheet" analogy with a dynamic, real-time particle field simulation.

## 🌌 Project Overview

Traditional visualizations of gravity often use a 2D rubber sheet with a massive object creating a depression. This project takes that concept into **three dimensions**, creating an interactive cubic lattice of particles that warp and distort in real-time as you move a massive object through space.

Instead of a static demonstration, this visualizer allows you to:

- **Move a massive object** through a 3D particle field in real-time
- **Adjust mass and gravitational strength** to see how different celestial bodies affect spacetime
- **Observe gravitational warping** as particles are pulled toward the mass
- **Interact with the visualization** using intuitive 3D camera controls

## 🚀 Current Features

### Core Visualization

- **3D Particle Lattice**: A cubic grid of ~46,000+ particles representing spacetime
- **Real-time Gravitational Warping**: Particles dynamically displaced based on inverse-square law physics
- **Interactive Massive Object**: A glowing sphere representing a planet, star, or black hole
- **Smooth Animations**: 60fps rendering using React Three Fiber and WebGL

### Interactive Controls

- **Position Control**: Move the massive object along X, Y, and Z axes
- **Mass Adjustment**: Scale from small planets (10 units) to massive stars (500 units)
- **Gravitational Strength**: Modify the gravitational constant for dramatic or subtle effects
- **Real-time Metrics**: View influence radius, average displacement, and warp intensity

### Visual Design

- **Starfield Background**: 5,000 stars for depth and immersion
- **Glowing Object**: Emissive material with outer glow effect
- **Dark Theme**: Space-like aesthetic with off-white particles
- **Responsive UI**: Clean control panel with visual indicators

## 🛠️ Technology Stack

- **React 19** - UI framework
- **Three.js** - 3D graphics engine
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers (OrbitControls, Stars)
- **Vite** - Fast build tool and dev server

## 📂 Project Structure

```
src/
├── components/
│   ├── ParticleField.jsx    # 3D lattice with gravitational displacement
│   ├── MassiveObject.jsx     # The planet/star/black hole sphere
│   └── Controls.jsx          # UI controls and metrics display
├── utils/
│   └── gravity.js            # Physics calculations (force, displacement, etc.)
├── config/
│   └── constants.js          # Configuration parameters
├── App.jsx                   # Main application component
└── main.jsx                  # Entry point
```

## 🎯 How It Works

1. **Particle Lattice Generation**: A cubic grid of particles is created at initialization
2. **Gravitational Calculation**: Each frame, every particle calculates its distance to the massive object
3. **Force Application**: Using `F = (G × M) / r²`, particles are displaced toward the mass
4. **Visual Update**: Particle positions update in real-time, creating the warping effect
5. **User Interaction**: Controls allow dynamic adjustment of position, mass, and gravitational strength

## 🔧 Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌟 What Can Be Improved

### Performance Optimizations

- **Spatial Partitioning**: Use octrees or spatial hashing to only calculate forces for nearby particles
- **Level of Detail (LOD)**: Reduce particle density in areas far from the massive object
- **Web Workers**: Offload physics calculations to background threads
- **Instanced Rendering**: Use Three.js instancing for better GPU performance
- **Adaptive Quality**: Dynamically adjust particle count based on device performance

### Visual Enhancements

- **Grid Lines**: Add subtle connecting lines between particles to show distortion more clearly
- **Color Gradients**: Color particles based on displacement magnitude (blue → red)
- **Trails**: Show particle motion trails when the object moves
- **Event Horizon**: Visual indicator for black hole scenarios
- **Shockwave Effects**: Animated ripples when mass or position changes dramatically
- **Bloom/Post-processing**: Add glow effects for more dramatic visuals

### Physics Accuracy

- **Time Dilation Visualization**: Show how time slows near massive objects
- **Orbital Mechanics**: Add smaller objects that orbit the massive body
- **Multiple Bodies**: Support multiple massive objects with gravitational interactions
- **Relativistic Effects**: Implement more accurate general relativity equations
- **Schwarzschild Radius**: Proper black hole event horizon calculations

### User Experience

- **Presets**: Quick-load configurations (Earth, Sun, Black Hole, Neutron Star)
- **Animation Paths**: Record and replay object movement patterns
- **Touch Controls**: Mobile-friendly interaction
- **VR Support**: Immersive VR experience using WebXR
- **Educational Mode**: Tooltips and explanations of physics concepts
- **Export**: Save screenshots or videos of visualizations

### Code Quality

- **TypeScript Migration**: Add type safety
- **Unit Tests**: Test physics calculations and component behavior
- **Performance Monitoring**: Add FPS counter and performance metrics
- **Accessibility**: Keyboard navigation and screen reader support
- **Documentation**: JSDoc comments and API documentation

## 🗺️ Future Development Roadmap

### Phase 1: Enhanced Visualization (Short-term)

- [ ] Implement particle color gradients based on displacement
- [ ] Add connecting grid lines between particles
- [ ] Create preset configurations for different celestial bodies
- [ ] Add particle trails for motion visualization
- [ ] Implement bloom/glow post-processing effects

### Phase 2: Advanced Physics (Medium-term)

- [ ] Add support for multiple massive objects
- [ ] Implement orbital mechanics for smaller bodies
- [ ] Add time dilation visualization
- [ ] Create accurate Schwarzschild radius for black holes
- [ ] Implement gravitational lensing effects

### Phase 3: Performance & Scale (Medium-term)

- [ ] Implement spatial partitioning (octree)
- [ ] Add Web Worker support for physics calculations
- [ ] Create adaptive quality system
- [ ] Optimize for mobile devices
- [ ] Support 100,000+ particles with LOD system

### Phase 4: Interactivity & Education (Long-term)

- [ ] Build educational mode with physics explanations
- [ ] Add animation recording and playback
- [ ] Create shareable visualization URLs
- [ ] Implement VR/AR support
- [ ] Add collaborative multi-user mode
- [ ] Create curriculum-aligned lesson plans

### Phase 5: Advanced Features (Long-term)

- [ ] Simulate gravitational waves
- [ ] Add particle collision detection
- [ ] Implement accretion disk visualization
- [ ] Create galaxy-scale simulations
- [ ] Add sound design (sonification of gravity)
- [ ] Export to scientific visualization formats

## 🎓 Educational Value

This project serves as:

- **Physics Education**: Demonstrates gravitational concepts in an intuitive way
- **3D Programming**: Example of WebGL/Three.js implementation
- **React Patterns**: Shows modern React hooks and component architecture
- **Performance Optimization**: Demonstrates handling large-scale particle systems

## 🤝 Contributing

Contributions are welcome! Areas of interest:

- Physics accuracy improvements
- Performance optimizations
- Visual enhancements
- Educational content
- Bug fixes and code quality

## 📝 License

This project is open source and available for educational and non-commercial use.

---

**Built with ❤️ to make gravity beautiful and interactive**
