// src/config/constants.js

export const CONFIG = {
  // Lattice parameters
  latticeSize: 20, // Size of cubic area (10x10x10 units)
  particleSpacing: 0.3, // Distance between particles
  particleSize: 0.03, // Visual size of dots
  particleColor: "#f5f5f0", // Off-white

  // Massive object parameters
  objectRadius: 0.5, // Visual size of the object
  objectMass: 100, // Mass (affects gravitational pull)
  gravitationalConstant: 0.5, // G constant (scaled for visualization)
  maxDisplacement: 1.5, // Maximum particle displacement
  falloffPower: 2, // Inverse square law (2) or adjust for effect

  // Camera
  initialCameraPosition: [15, 15, 15],

  // Visual
  objectColor: "#ff6b6b", // Color of the massive object
  backgroundColor: "#0a0a0a", // Dark background

  // Physics boundaries
  minMass: 10,
  maxMass: 500,
  minGravitationalConstant: 0.1,
  maxGravitationalConstant: 2.0,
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
    mass: 300,
    gravitationalConstant: 0.8,
    model: "INVERSE_SQUARE",
    color: "#FDB813",
    radius: 0.7,
  },
  BLACK_HOLE: {
    name: "Black Hole",
    mass: 500,
    gravitationalConstant: 1.5,
    model: "BLACK_HOLE",
    color: "#9C27B0",
    radius: 0.4,
  },
  NEUTRON_STAR: {
    name: "Neutron Star",
    mass: 400,
    gravitationalConstant: 1.2,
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
