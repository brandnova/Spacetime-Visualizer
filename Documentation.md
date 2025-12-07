# Spacetime Visualizer - Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [How It Works](#how-it-works)
3. [Architecture](#architecture)
4. [Adding Objects](#adding-objects)
5. [Adding Presets](#adding-presets)
6. [Configuration](#configuration)
7. [Development](#development)

---

## Project Overview

### What is Spacetime Visualizer?

Spacetime Visualizer is an interactive 3D web application that demonstrates gravitational warping of spacetime using real-time physics simulation. Unlike traditional 2D "rubber sheet" analogies, this visualization shows how massive objects warp a 3D field of particles, providing an intuitive understanding of general relativity concepts.

### Purpose

- **Educational**: Teach gravitational physics and orbital mechanics
- **Interactive**: Real-time manipulation of objects and parameters
- **Visual**: Color-coded displacement shows field strength
- **Accurate**: Based on Newton's law of universal gravitation

### Key Features

- Multiple gravitational objects (up to 10)
- 15+ object presets (planets, stars, black holes, quasars)
- 8+ orbital presets (binary systems, planetary systems, galaxies)
- Orbital mechanics with nested orbits
- Color gradients showing gravitational field strength
- 5 quality presets for different device capabilities
- Smooth 60fps animations
- Adjustable physics parameters

---

## How It Works

### Physics Engine

The visualization calculates gravitational forces using Newton's law:

```
F = (G × M) / r^n
displacement = min(F, maxDisplacement)
```

Where:

- **G**: Gravitational constant (0.1 - 10.0)
- **M**: Mass of object (10 - 2000)
- **r**: Distance from object
- **n**: Falloff power (2 for inverse-square, 3 for inverse-cube)

### Particle Field

The particle field consists of 11k-111k particles (depending on quality) arranged in a cubic lattice. Each frame:

1. Calculate displacement for each particle from all objects
2. Use gravitational superposition for multiple objects
3. Apply displacement (capped at maxDisplacement)
4. Update particle color based on displacement magnitude
5. Render updated positions

### Color Gradients

Particles change color based on displacement magnitude:

- **Blue (#66B3FF)**: No displacement (flat spacetime)
- **Orange (#FFB366)**: Medium displacement
- **Red (#FF6666)**: Maximum displacement

### Orbital Mechanics

Objects can orbit around:

- **Other objects**: Moon orbits Earth
- **Barycenter**: Binary stars orbit common center

Orbital calculations:

```javascript
velocity = sqrt((G * M) / radius);
angularVelocity = velocity / radius;
newAngle = angle + angularVelocity * deltaTime * speed;
position = [
  centerX + radius * cos(angle),
  centerY + radius * sin(angle),
  centerZ,
];
```

---

## Architecture

### Tech Stack

- **React 19**: UI and state management
- **Three.js**: 3D rendering engine
- **@react-three/fiber**: React renderer for Three.js
- **@react-three/drei**: Helper components
- **Vite**: Build tool and dev server

### Component Structure

```
src/
├── components/
│   ├── Scene.jsx           # Main 3D scene with animation loop
│   ├── ParticleField.jsx   # Particle lattice with warping
│   ├── MassiveObject.jsx   # Individual gravitational object
│   ├── OrbitPath.jsx       # Orbital trajectory visualization
│   ├── Controls.jsx        # UI controls (tabbed interface)
│   ├── ObjectList.jsx      # Object management list
│   └── InfoPanel.jsx       # Documentation panel
├── utils/
│   ├── gravity.js          # Gravitational calculations
│   └── orbital.js          # Orbital mechanics
├── config/
│   └── constants.js        # Configuration and presets
├── App.jsx                 # Root component
└── main.jsx                # Entry point
```

### State Management

**App.jsx** manages global state:

- `objects`: Array of gravitational objects
- `selectedObjectId`: Currently selected object
- `isPlaying`: Animation state
- `timeSpeed`: Animation speed multiplier
- `quality`: Particle field quality level

**Scene.jsx** uses refs for animation:

- `objectsRef`: Live object positions (no re-renders)
- `meshRefsRef`: Three.js mesh references
- Direct mesh updates in `useFrame` loop

### Performance Optimizations

1. **Ref-based animations**: Zero React re-renders during motion
2. **Color lookup table**: Pre-calculated 100 color steps
3. **Frame skipping**: Lower quality = fewer updates
4. **Fixed timestep**: Smooth animations regardless of FPS
5. **Quality presets**: Adaptive particle count

---

## Adding Objects

### Object Structure

Objects are defined in `src/config/constants.js` under `OBJECT_PRESETS`:

```javascript
OBJECT_NAME: {
  name: "Display Name",
  mass: 100,                    // 10-2000
  gravitationalConstant: 0.5,   // 0.1-10.0
  model: "INVERSE_SQUARE",      // or INVERSE_CUBE, BLACK_HOLE, CUSTOM
  color: "#4A90E2",             // Hex color
  radius: 0.5,                  // Visual size
}
```

### Gravitational Models

**INVERSE_SQUARE**: Standard gravity (n=2)

```javascript
F = ((G * M) / r) ^ 2;
```

**INVERSE_CUBE**: Stronger falloff (n=3)

```javascript
F = ((G * M) / r) ^ 3;
```

**BLACK_HOLE**: Same as inverse square, visual distinction

**CUSTOM**: User-defined parameters

### Example: Adding a New Object

```javascript
// In src/config/constants.js
export const OBJECT_PRESETS = {
  // ... existing objects

  RED_GIANT: {
    name: "Red Giant",
    mass: 500,
    gravitationalConstant: 2.0,
    model: "INVERSE_SQUARE",
    color: "#FF4500",
    radius: 0.8,
  },
};
```

The object will automatically appear in the "Add Object" dropdown.

---

## Adding Presets

### Orbital Preset Structure

Orbital presets are defined in `src/config/constants.js` under `ORBITAL_PRESETS`:

```javascript
PRESET_NAME: {
  name: "Display Name",
  description: "Brief description",
  objects: [
    {
      preset: 'OBJECT_PRESET_NAME',
      position: [x, y, z],
      orbit: {                    // Optional
        enabled: true,
        centerIndex: 0,           // Index of center object (or null for barycenter)
        radius: 5,
        speed: 1.0,
        clockwise: false,
        barycenter: [0, 0, 0]     // Only if centerIndex is null
      }
    },
    // ... more objects
  ]
}
```

### Orbit Types

**Object Orbit**: Object orbits another object

```javascript
orbit: {
  enabled: true,
  centerIndex: 0,      // Orbit first object in array
  radius: 5,
  speed: 1.0,
  clockwise: false
}
```

**Barycenter Orbit**: Object orbits fixed point

```javascript
orbit: {
  enabled: true,
  centerIndex: null,
  radius: 5,
  speed: 1.0,
  clockwise: false,
  barycenter: [0, 0, 0]
}
```

### Example: Creating a Preset

```javascript
// In src/config/constants.js
export const ORBITAL_PRESETS = {
  // ... existing presets

  NEPTUNE_SYSTEM: {
    name: "Neptune System",
    description: "Neptune with Triton",
    objects: [
      {
        preset: "JUPITER", // Use Jupiter as Neptune stand-in
        position: [0, 0, 0],
      },
      {
        preset: "MOON",
        position: [5, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 5,
          speed: 1.5,
          clockwise: true, // Triton has retrograde orbit!
        },
      },
    ],
  },
};
```

---

## Configuration

### constants.js Overview

The `src/config/constants.js` file contains all configuration:

```javascript
export const CONFIG = {
  // Particle field
  latticeSize: 30,
  particleSpacing: 0.25,
  particleSize: 0.02,
  particleColor: "#66B3FF",

  // Color gradients
  colorGradient: {
    enabled: true,
    minColor: "#66B3FF",
    midColor: "#FFB366",
    maxColor: "#FF6666",
  },

  // Quality presets
  qualityPresets: {
    /* ... */
  },

  // Physics
  objectMass: 100,
  gravitationalConstant: 0.5,
  maxDisplacement: 5.0,
  falloffPower: 2,

  // Camera
  initialCameraPosition: [25, 25, 25],

  // Boundaries
  minMass: 10,
  maxMass: 2000,
  minGravitationalConstant: 0.1,
  maxGravitationalConstant: 10.0,
};
```

### Quality Presets

Adjust particle count and performance:

```javascript
qualityPresets: {
  VERY_LOW: {
    latticeSize: 15,
    particleSpacing: 0.6,
    particleCount: "~11k"
  },
  // ... up to ULTRA (~111k)
}
```

### Performance Settings

```javascript
export const PERFORMANCE = {
  MAX_OBJECTS: 10,
};
```

---

## Development

### Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### File Structure

```
spacetime-visualizer/
├── src/
│   ├── components/      # React components
│   ├── utils/           # Utility functions
│   ├── config/          # Configuration
│   ├── App.jsx          # Root component
│   └── main.jsx         # Entry point
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md            # Project overview
```

### Key Concepts

**Ref-based Animation**:

- Use `useRef` for values that change every frame
- Update Three.js meshes directly
- Avoid `setState` in `useFrame` loop

**Fixed Timestep**:

```javascript
useFrame((state, delta) => {
  const fixedDelta = Math.min(delta, 1 / 60) * timeSpeed;
  // Use fixedDelta for calculations
});
```

**Color Optimization**:

```javascript
// Pre-calculate color lookup table
const colorLookup = useMemo(() => {
  // Calculate 100 color steps
}, []);

// Use in render loop
const index = Math.floor(t * 100);
const color = colorLookup[index];
```

### Adding Features

1. **New Physics Model**: Add to `GRAVITATIONAL_MODELS` in `constants.js`
2. **New Visualization**: Create component in `src/components/`
3. **New Calculation**: Add utility function to `src/utils/`
4. **New UI Control**: Modify `Controls.jsx`

### Performance Tips

- Keep particle count reasonable (< 200k)
- Use quality presets for device adaptation
- Optimize calculations in `useFrame` loop
- Use `useMemo` for expensive computations
- Profile with React DevTools

---

## License

MIT License - See LICENSE file for details

---

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## Support

For issues or questions:

- Open an issue on GitHub
- Check existing documentation
- Review code comments

---

**Built with ❤️ using React, Three.js, and physics**
