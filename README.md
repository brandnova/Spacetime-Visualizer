# Spacetime Visualizer

An interactive 3D visualization of gravitational warping and orbital mechanics using real-time physics simulation.

![Spacetime Visualizer](https://img.shields.io/badge/React-19-blue) ![Three.js](https://img.shields.io/badge/Three.js-Latest-green) ![License](https://img.shields.io/badge/license-MIT-orange)

## Overview

Spacetime Visualizer demonstrates how massive objects warp spacetime using a 3D particle field. Unlike traditional 2D "rubber sheet" analogies, this visualization shows gravitational effects in three dimensions with real-time physics and orbital mechanics.

## Features

- **Interactive 3D Visualization** - Real-time gravitational warping with color-coded field strength
- **Multiple Objects** - Add up to 10 gravitational objects simultaneously
- **Orbital Mechanics** - Objects can orbit each other with nested orbit support
- **15+ Object Presets** - Planets, stars, black holes, pulsars, and quasars
- **8+ Orbital Presets** - Pre-configured systems (binary stars, planetary systems, galaxies)
- **Quality Settings** - 5 performance levels for different device capabilities
- **Smooth Animations** - 60fps with optimized rendering
- **Adjustable Physics** - Configure mass, gravity, and orbital parameters

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Controls

### Camera

- **Mouse Drag** - Rotate view
- **Mouse Wheel** - Zoom in/out (2-100 units)
- **Right Click + Drag** - Pan view

### Objects

- **Add Objects** - Choose from 15+ presets in sidebar
- **Edit Objects** - Select and adjust mass, position, gravity
- **Enable Orbits** - Configure orbital parameters
- **Load Presets** - Try pre-configured orbital systems

### Animation

- **Play/Pause** - Control animation
- **Speed** - Adjust from 0.1x to 10x
- **Quality** - Choose performance level

## Tech Stack

- **React 19** - UI framework
- **Three.js** - 3D rendering engine
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Helper components
- **Vite** - Build tool and dev server

## Documentation

For detailed documentation including how to add objects, create presets, and understand the physics engine, see [Documentation.md](./Documentation.md).

## Performance

The simulation runs at 60fps with 11k-111k particles depending on quality settings. Performance optimizations include:

- Ref-based animation system (zero React re-renders)
- Color lookup table for gradient calculations
- Adaptive frame skipping for low-end devices
- Fixed timestep for smooth motion

## License

MIT License - See [LICENSE](./LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using React, Three.js, and physics**
