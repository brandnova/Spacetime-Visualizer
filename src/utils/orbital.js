// src/utils/orbital.js

/**
 * Calculate orbital velocity for a circular orbit
 * Uses v = sqrt(GM/r)
 * @param {number} centralMass - Mass of the central object
 * @param {number} radius - Orbital radius
 * @param {number} gravitationalConstant - G constant
 * @returns {number} Orbital velocity
 */
export function calculateOrbitalVelocity(
  centralMass,
  radius,
  gravitationalConstant
) {
  if (radius <= 0) return 0;
  return Math.sqrt((gravitationalConstant * centralMass) / radius);
}

/**
 * Calculate orbital period (time for one complete orbit)
 * Uses Kepler's third law: T = 2π * sqrt(r³/GM)
 * @param {number} centralMass - Mass of the central object
 * @param {number} radius - Orbital radius
 * @param {number} gravitationalConstant - G constant
 * @returns {number} Orbital period in seconds (simulation time)
 */
export function calculateOrbitalPeriod(
  centralMass,
  radius,
  gravitationalConstant
) {
  if (radius <= 0 || centralMass <= 0) return 0;
  return (
    2 *
    Math.PI *
    Math.sqrt(Math.pow(radius, 3) / (gravitationalConstant * centralMass))
  );
}

/**
 * Calculate angular velocity (radians per second)
 * ω = v / r
 * @param {number} velocity - Orbital velocity
 * @param {number} radius - Orbital radius
 * @returns {number} Angular velocity in radians per second
 */
export function calculateAngularVelocity(velocity, radius) {
  if (radius <= 0) return 0;
  return velocity / radius;
}

/**
 * Update orbital position for an object
 * @param {Object} object - Object with orbital properties
 * @param {Array<Object>} allObjects - All objects (to find orbit center)
 * @param {number} deltaTime - Time elapsed since last frame
 * @returns {Array<number>} New position [x, y, z]
 */
export function updateOrbitalPosition(object, allObjects, deltaTime) {
  if (!object.isOrbiting || object.orbitCenter === null) {
    return object.position;
  }

  let centerPos;
  let centerMass;
  let centerG;
  
  // Check if orbiting around barycenter or another object
  if (object.orbitCenter === 'barycenter' && object.orbitBarycenter) {
    // Orbit around fixed barycenter point
    centerPos = object.orbitBarycenter;
    // For barycenter, use object's own mass and G for velocity calculation
    centerMass = object.mass * 2; // Approximate for binary system
    centerG = object.gravitationalConstant;
  } else {
    // Find the center object
    const centerObject = allObjects.find((obj) => obj.id === object.orbitCenter);
    if (!centerObject) {
      // Center object doesn't exist, stop orbiting
      return object.position;
    }
    centerPos = centerObject.position;
    centerMass = centerObject.mass;
    centerG = centerObject.gravitationalConstant;
  }

  const radius = object.orbitRadius;
  const speedMultiplier = object.orbitSpeed || 1.0;

  // Calculate orbital velocity
  const velocity = calculateOrbitalVelocity(centerMass, radius, centerG);

  // Calculate angular velocity
  const angularVelocity = calculateAngularVelocity(velocity, radius);

  // Update angle
  const direction = object.orbitClockwise ? -1 : 1;
  const newAngle =
    object.orbitAngle +
    angularVelocity * deltaTime * speedMultiplier * direction;

  // Calculate new position (orbit in XY plane for now)
  const x = centerPos[0] + radius * Math.cos(newAngle);
  const y = centerPos[1] + radius * Math.sin(newAngle);
  const z = centerPos[2]; // Keep same Z as center for 2D orbit

  return [x, y, z];
}

/**
 * Generate points for orbit path visualization
 * @param {Array<number>} center - Center position [x, y, z]
 * @param {number} radius - Orbital radius
 * @param {number} segments - Number of segments (higher = smoother)
 * @returns {Array<number>} Flat array of points for Three.js
 */
export function generateOrbitPath(center, radius, segments = 64) {
  const points = [];

  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const x = center[0] + radius * Math.cos(angle);
    const y = center[1] + radius * Math.sin(angle);
    const z = center[2];

    points.push(x, y, z);
  }

  return new Float32Array(points);
}

/**
 * Calculate initial orbit angle based on current position relative to center
 * @param {Array<number>} objectPos - Object position [x, y, z]
 * @param {Array<number>} centerPos - Center position [x, y, z]
 * @returns {number} Angle in radians
 */
export function calculateInitialOrbitAngle(objectPos, centerPos) {
  const dx = objectPos[0] - centerPos[0];
  const dy = objectPos[1] - centerPos[1];
  return Math.atan2(dy, dx);
}

/**
 * Calculate distance between two positions
 * @param {Array<number>} pos1 - Position 1 [x, y, z]
 * @param {Array<number>} pos2 - Position 2 [x, y, z]
 * @returns {number} Distance
 */
export function calculateDistance(pos1, pos2) {
  const dx = pos1[0] - pos2[0];
  const dy = pos1[1] - pos2[1];
  const dz = pos1[2] - pos2[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}
