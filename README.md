# Spacetime Visualizer

<p align="center">
  <img src="public/spacetime-visualizer.png" alt="Spacetime Visualizer Logo" width="180" />
</p>

An interactive 3D visualization of gravitational warping and orbital mechanics using real-time physics simulation.

![React](https://img.shields.io/badge/React-19-blue)
![Three.js](https://img.shields.io/badge/Three.js-Latest-green)
![License](https://img.shields.io/badge/license-MIT-orange)

---

## 📸 Preview

<p align="center">
  <img src="public/three-body-system.png" alt="Spacetime Visualizer Screenshot" width="700" />
</p>

---

## 🌌 Overview

Spacetime Visualizer demonstrates how massive objects warp spacetime using a 3D particle field.  
Instead of the classic 2D rubber-sheet analogy, this project renders gravitational distortion and orbital mechanics in true 3D with real-time physics.

---

## 🚀 Features

- **Interactive 3D Visualization** – Real-time gravitational warping with color-coded field strength  
- **Multiple Objects** – Add up to 10 gravitational bodies simultaneously  
- **Orbital Mechanics** – Support for multi-body orbits and nested orbital systems  
- **15+ Object Presets** – Planets, stars, black holes, pulsars, quasars  
- **8+ Orbital Presets** – Binary stars, planetary systems, galactic formations  
- **Quality Settings** – 5 performance levels (11k–111k particles)  
- **Optimized Rendering** – 60fps target with instancing and efficient shaders  
- **Adjustable Physics** – Mass, gravity constant, orbital parameters, and more  

---

## ⚡ Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
````

Then open:
[http://localhost:5173](http://localhost:5173)

---

## 🎮 Controls

### Camera

* **Drag** – Rotate
* **Scroll** – Zoom (2–100 units)
* **Right-Click + Drag** – Pan

### Objects

* **Add Objects** – Choose from presets
* **Edit Objects** – Adjust mass, position, gravity
* **Enable Orbits** – Configure orbital paths
* **Load Presets** – Preconfigured star systems & galaxies

### Animation

* **Play / Pause**
* **Speed** – 0.1x to 10x
* **Quality** – Adjust particle count & performance

---

## 🛠 Tech Stack

* **React 19**
* **Three.js**
* **@react-three/fiber**
* **@react-three/drei**
* **Vite**

---

## 📘 Documentation

See: **[Documentation.md](./Documentation.md)**
Includes object creation, preset design, and physics breakdown.

---

## 🧩 Performance Notes

The simulation is optimized for smooth behavior across devices using:

* Ref-based animation (no React re-renders per frame)
* Lookup tables for coloring & gradients
* Adaptive frame skipping
* Fixed timestep integration
* Instanced meshes for massive particle counts

---

## 📜 License

MIT License — See **[LICENSE](./LICENSE)**

---

## 🤝 Contributing

Pull Requests are welcome for improvements in physics, rendering, UX, or documentation.

---

**Built with ❤️ using React, Three.js, and physics**
By Brand Nova