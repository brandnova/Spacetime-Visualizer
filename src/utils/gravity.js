// src/utils/gravity.js

/**
 * Calculate gravitational force between two points
 * @param {number} mass - Mass of the object
 * @param {number} distance - Distance between object and point
 * @param {number} gravitationalConstant - G constant
 * @param {number} falloffPower - Power for inverse law (default: 2 for inverse square)
 * @returns {number} Force magnitude
 */
export function calculateGravitationalForce(mass, distance, gravitationalConstant, falloffPower = 2) {
  if (distance === 0) return 0;
  return (mass * gravitationalConstant) / Math.pow(distance, falloffPower);
}

/**
 * Calculate displacement vector for a particle due to gravity
 * @param {Array<number>} particlePos - [x, y, z] position of particle
 * @param {Array<number>} objectPos - [x, y, z] position of massive object
 * @param {number} mass - Mass of the object
 * @param {number} gravitationalConstant - G constant
 * @param {number} maxDisplacement - Maximum allowed displacement
 * @param {number} falloffPower - Power for inverse law
 * @returns {Array<number>} Displacement vector [dx, dy, dz]
 */
export function calculateDisplacement(
  particlePos,
  objectPos,
  mass,
  gravitationalConstant,
  maxDisplacement,
  falloffPower = 2
) {
  // Calculate distance vector
  const dx = particlePos[0] - objectPos[0];
  const dy = particlePos[1] - objectPos[1];
  const dz = particlePos[2] - objectPos[2];
  
  // Calculate distance magnitude
  const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
  
  // Avoid division by zero
  if (distance < 0.01) {
    return [0, 0, 0];
  }
  
  // Calculate force
  const force = calculateGravitationalForce(mass, distance, gravitationalConstant, falloffPower);
  
  // Clamp to max displacement
  const displacementMagnitude = Math.min(force, maxDisplacement);
  
  // Normalize direction vector (toward the mass, so negate)
  const dirX = -dx / distance;
  const dirY = -dy / distance;
  const dirZ = -dz / distance;
  
  // Return displacement vector
  return [
    dirX * displacementMagnitude,
    dirY * displacementMagnitude,
    dirZ * displacementMagnitude
  ];
}

/**
 * Calculate the influence radius (where force drops below a threshold)
 * @param {number} mass - Mass of the object
 * @param {number} gravitationalConstant - G constant
 * @param {number} threshold - Force threshold (default: 0.1)
 * @param {number} falloffPower - Power for inverse law
 * @returns {number} Radius of influence
 */
export function calculateInfluenceRadius(mass, gravitationalConstant, threshold = 0.1, falloffPower = 2) {
  // Solve for distance where force equals threshold
  // threshold = (mass * G) / distance^falloffPower
  // distance = ((mass * G) / threshold)^(1/falloffPower)
  return Math.pow((mass * gravitationalConstant) / threshold, 1 / falloffPower);
}

/**
 * Simulate Schwarzschild radius (event horizon for black holes)
 * This is a simplified visualization formula, not the actual physics formula
 * @param {number} mass - Mass of the object
 * @returns {number} Approximate event horizon radius
 */
export function calculateEventHorizon(mass) {
  // Simplified: event horizon grows with mass
  // In reality: r_s = 2GM/c^2, but we'll use a simpler scaling
  return mass / 100; // Adjust scaling factor as needed
}

/**
 * Calculate superposition of gravitational effects from multiple objects
 * @param {Array<number>} particlePos - [x, y, z] position of particle
 * @param {Array<Object>} objects - Array of massive objects with position, mass, gravitationalConstant, falloffPower
 * @param {number} maxDisplacement - Maximum allowed displacement
 * @returns {Array<number>} Total displacement vector [dx, dy, dz]
 */
export function calculateSuperposition(particlePos, objects, maxDisplacement) {
  let totalDx = 0;
  let totalDy = 0;
  let totalDz = 0;
  
  for (const obj of objects) {
    const displacement = calculateDisplacement(
      particlePos,
      obj.position,
      obj.mass,
      obj.gravitationalConstant,
      maxDisplacement,
      obj.falloffPower || 2
    );
    
    totalDx += displacement[0];
    totalDy += displacement[1];
    totalDz += displacement[2];
  }
  
  // Clamp total displacement to max
  const totalMagnitude = Math.sqrt(totalDx * totalDx + totalDy * totalDy + totalDz * totalDz);
  
  if (totalMagnitude > maxDisplacement) {
    const scale = maxDisplacement / totalMagnitude;
    totalDx *= scale;
    totalDy *= scale;
    totalDz *= scale;
  }
  
  return [totalDx, totalDy, totalDz];
}