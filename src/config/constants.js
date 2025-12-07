// src/config/constants.js

export const CONFIG = {
  // Lattice parameters
  latticeSize: 30, // Increased from 20 for larger field
  particleSpacing: 0.25, // Tighter spacing for more particles
  particleSize: 0.02, // Smaller particles
  particleColor: "#66B3FF", // Brighter blue for better visibility
  
  // Color gradient for displacement visualization
  colorGradient: {
    enabled: true,
    minColor: "#66B3FF", // Bright blue (no displacement)
    midColor: "#FFB366", // Bright orange (medium displacement)
    maxColor: "#FF6666", // Bright red (max displacement)
  },
  
  // Performance quality presets
  qualityPresets: {
    VERY_LOW: {
      name: "Very Low (Fastest)",
      latticeSize: 15,
      particleSpacing: 0.6,
      particleSize: 0.03,
      particleCount: "~11k"
    },
    LOW: {
      name: "Low (Fast)",
      latticeSize: 20,
      particleSpacing: 0.5,
      particleSize: 0.025,
      particleCount: "~27k"
    },
    MEDIUM: {
      name: "Medium (Balanced)",
      latticeSize: 22,
      particleSpacing: 0.4,
      particleSize: 0.022,
      particleCount: "~46k"
    },
    HIGH: {
      name: "High (Quality)",
      latticeSize: 25,
      particleSpacing: 0.35,
      particleSize: 0.02,
      particleCount: "~75k"
    },
    ULTRA: {
      name: "Ultra (Best)",
      latticeSize: 28,
      particleSpacing: 0.3,
      particleSize: 0.018,
      particleCount: "~111k"
    }
  },

  // Massive object parameters
  objectRadius: 0.5, // Visual size of the object
  objectMass: 100, // Mass (affects gravitational pull)
  gravitationalConstant: 0.5, // G constant (scaled for visualization)
  maxDisplacement: 5.0, // Increased for dramatic warping effects
  falloffPower: 2, // Inverse square law (2) or adjust for effect

  // Camera
  initialCameraPosition: [25, 25, 25], // Moved back for better overview

  // Visual
  objectColor: "#ff6b6b", // Color of the massive object
  backgroundColor: "#0a0a0a", // Dark background

  // Physics boundaries (increased for extreme objects like black holes)
  minMass: 10,
  maxMass: 2000, // Increased for massive objects
  minGravitationalConstant: 0.1,
  maxGravitationalConstant: 10.0, // Increased for extreme gravity
};

// Gravitational Models
export const GRAVITATIONAL_MODELS = {
  INVERSE_SQUARE: {
    name: "Inverse Square Law",
    description: "Standard Newtonian gravity (1/r²)",
    falloffPower: 2,
    color: "#4CAF50",
  },
  INVERSE_CUBE: {
    name: "Inverse Cube Law",
    description: "Weaker falloff (1/r³)",
    falloffPower: 3,
    color: "#2196F3",
  },
  BLACK_HOLE: {
    name: "Black Hole",
    description: "Stronger near-field warping (1/r^1.5)",
    falloffPower: 1.5,
    color: "#9C27B0",
  },
  CUSTOM: {
    name: "Custom",
    description: "User-defined falloff power",
    falloffPower: 2,
    color: "#FF9800",
  },
};

// Object Presets
export const OBJECT_PRESETS = {
  EARTH: {
    name: "Earth",
    mass: 100,
    gravitationalConstant: 0.5,
    model: "INVERSE_SQUARE",
    color: "#4A90E2",
    radius: 0.5,
  },
  SUN: {
    name: "Sun",
    mass: 800, // Increased for dramatic effect
    gravitationalConstant: 3.0, // Increased for visible warping
    model: "INVERSE_SQUARE",
    color: "#FDB813",
    radius: 0.7,
  },
  BLACK_HOLE: {
    name: "Black Hole",
    mass: 1500, // Extreme mass for dramatic warping
    gravitationalConstant: 8.0, // Extreme gravity
    model: "BLACK_HOLE",
    color: "#9C27B0",
    radius: 0.4,
  },
  NEUTRON_STAR: {
    name: "Neutron Star",
    mass: 600, // Increased for dramatic effect
    gravitationalConstant: 2.5,
    model: "INVERSE_SQUARE",
    color: "#E91E63",
    radius: 0.3,
  },
  MOON: {
    name: "Moon",
    mass: 50,
    gravitationalConstant: 0.3,
    model: "INVERSE_SQUARE",
    color: "#BDBDBD",
    radius: 0.35,
  },
  JUPITER: {
    name: "Jupiter",
    mass: 400,
    gravitationalConstant: 1.5,
    model: "INVERSE_SQUARE",
    color: "#D4A574",
    radius: 0.6,
  },
  SATURN: {
    name: "Saturn",
    mass: 350,
    gravitationalConstant: 1.3,
    model: "INVERSE_SQUARE",
    color: "#F4E4C1",
    radius: 0.65,
  },
  WHITE_DWARF: {
    name: "White Dwarf",
    mass: 700,
    gravitationalConstant: 4.0,
    model: "INVERSE_CUBE",
    color: "#E0F7FF",
    radius: 0.25,
  },
  PULSAR: {
    name: "Pulsar",
    mass: 800,
    gravitationalConstant: 5.0,
    model: "INVERSE_SQUARE",
    color: "#00FFFF",
    radius: 0.2,
  },
  QUASAR: {
    name: "Quasar",
    mass: 2000,
    gravitationalConstant: 10.0,
    model: "BLACK_HOLE",
    color: "#8B00FF",
    radius: 0.5,
  },
  CUSTOM: {
    name: "Custom Object",
    mass: 100,
    gravitationalConstant: 0.5,
    model: "CUSTOM",
    color: "#FF6B6B",
    radius: 0.5,
  },
};

// Performance Settings
export const PERFORMANCE = {
  MAX_OBJECTS: 10,
  INFLUENCE_THRESHOLD: 0.01,
  ENABLE_OPTIMIZATIONS: true,
};

// Orbital Presets
export const ORBITAL_PRESETS = {
  MOON_EARTH: {
    name: 'Moon orbiting Earth',
    description: 'Simple two-body system',
    objects: [
      { 
        preset: 'EARTH', 
        position: [0, 0, 0],
        orbit: null
      },
      { 
        preset: 'MOON', 
        position: [3, 0, 0],
        orbit: { 
          enabled: true,
          centerIndex: 0, 
          radius: 3, 
          speed: 1.5,
          clockwise: false
        }
      }
    ]
  },
  EARTH_SUN: {
    name: 'Earth orbiting Sun',
    description: 'Planet orbiting a star',
    objects: [
      { 
        preset: 'SUN', 
        position: [0, 0, 0],
        orbit: null
      },
      { 
        preset: 'EARTH', 
        position: [7, 0, 0],
        orbit: { 
          enabled: true,
          centerIndex: 0, 
          radius: 7, 
          speed: 1.0,
          clockwise: false
        }
      }
    ]
  },
  SOLAR_SYSTEM_MINI: {
    name: 'Earth-Moon orbiting Sun',
    description: 'Nested orbital system',
    objects: [
      { 
        preset: 'SUN', 
        position: [0, 0, 0],
        orbit: null
      },
      { 
        preset: 'EARTH', 
        position: [7, 0, 0],
        orbit: { 
          enabled: true,
          centerIndex: 0, 
          radius: 7, 
          speed: 1.0,
          clockwise: false
        }
      },
      { 
        preset: 'MOON', 
        position: [9.5, 0, 0],
        orbit: { 
          enabled: true,
          centerIndex: 1, 
          radius: 2.5, 
          speed: 3.0,
          clockwise: false
        }
      }
    ]
  },
  BINARY_STARS: {
    name: 'Binary Star System',
    description: 'Two stars orbiting common center',
    objects: [
      { 
        preset: 'SUN', 
        position: [-4, 0, 0],
        orbit: { 
          enabled: true,
          centerIndex: null, // Will orbit around barycenter at origin
          radius: 4, 
          speed: 1.0,
          clockwise: false,
          barycenter: [0, 0, 0] // Common center of mass
        }
      },
      { 
        preset: 'SUN', 
        position: [4, 0, 0],
        orbit: { 
          enabled: true,
          centerIndex: null, // Will orbit around barycenter at origin
          radius: 4, 
          speed: 1.0,
          clockwise: false,
          barycenter: [0, 0, 0] // Common center of mass (same as first)
        }
      }
    ]
  },
  JUPITER_SYSTEM: {
    name: 'Jupiter System',
    description: 'Jupiter with 4 Galilean moons',
    objects: [
      {
        preset: 'JUPITER',
        position: [0, 0, 0]
      },
      {
        preset: 'MOON',
        position: [3, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 3,
          speed: 2.0,
          clockwise: false
        }
      },
      {
        preset: 'MOON',
        position: [4.5, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 4.5,
          speed: 1.5,
          clockwise: false
        }
      },
      {
        preset: 'MOON',
        position: [6, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 6,
          speed: 1.2,
          clockwise: false
        }
      },
      {
        preset: 'MOON',
        position: [7.5, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 7.5,
          speed: 1.0,
          clockwise: false
        }
      }
    ]
  },
  PULSAR_BINARY: {
    name: 'Pulsar Binary',
    description: 'Two pulsars in tight orbit',
    objects: [
      {
        preset: 'PULSAR',
        position: [-3, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: null,
          radius: 3,
          speed: 2.0,
          clockwise: false,
          barycenter: [0, 0, 0]
        }
      },
      {
        preset: 'PULSAR',
        position: [3, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: null,
          radius: 3,
          speed: 2.0,
          clockwise: false,
          barycenter: [0, 0, 0]
        }
      }
    ]
  },
  GALAXY_CENTER: {
    name: 'Galaxy Center',
    description: 'Quasar with orbiting stars',
    objects: [
      {
        preset: 'QUASAR',
        position: [0, 0, 0]
      },
      {
        preset: 'SUN',
        position: [5, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 5,
          speed: 1.5,
          clockwise: false
        }
      },
      {
        preset: 'SUN',
        position: [8, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 8,
          speed: 1.0,
          clockwise: false
        }
      },
      {
        preset: 'EARTH',
        position: [11, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 11,
          speed: 0.8,
          clockwise: false
        }
      }
    ]
  },
  ASTEROID_BELT: {
    name: 'Asteroid Belt',
    description: 'Sun with orbiting asteroids',
    objects: [
      {
        preset: 'SUN',
        position: [0, 0, 0]
      },
      {
        preset: 'MOON',
        position: [6, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 6,
          speed: 1.2,
          clockwise: false
        }
      },
      {
        preset: 'MOON',
        position: [7, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 7,
          speed: 1.1,
          clockwise: false
        }
      },
      {
        preset: 'MOON',
        position: [8, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 8,
          speed: 1.0,
          clockwise: false
        }
      },
      {
        preset: 'MOON',
        position: [9, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 9,
          speed: 0.9,
          clockwise: false
        }
      },
      {
        preset: 'MOON',
        position: [10, 0, 0],
        orbit: {
          enabled: true,
          centerIndex: 0,
          radius: 10,
          speed: 0.8,
          clockwise: false
        }
      }
    ]
  }
};

