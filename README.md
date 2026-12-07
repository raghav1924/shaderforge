# ShaderForge

> **Interactive WebGL Fragment Shader Studio, React Component Exporter & FastAPI Preset API**  
> Built with **Next.js 15**, **React 19**, **Tailwind CSS**, **Raw WebGL GLSL**, and a lightweight **FastAPI** backend.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js: 15](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688.svg)](https://fastapi.tiangolo.com/)
[![Author](https://img.shields.io/badge/Architect-Jatin%20Sharma-38bdf8.svg)](https://jatinsh.netlify.app/)

---

## Why ShaderForge?

Modern landing pages use living GPU shader backgrounds, but raw GLSL setup and uniform wiring break normal frontend workflows. **ShaderForge** gives developers 6 mouse-reactive WebGL fragment shaders with live uniform sliders, hero typography overlay previews, instant React TSX / GLSL / CSS export, and a lightweight FastAPI backend.

- **6 Live WebGL Shaders:** `Liquid Aurora Mesh`, `Chromatic Prism Glass`, `Obsidian Bayer Dither`, `Kinetic Warp Grid`, `Solaris Metaball Field`, `Cyber Phosphor Scanline`.
- **Performance & Accessibility Built-In:** `IntersectionObserver` off-screen render pausing, `prefers-reduced-motion` guard, and radial CSS fallbacks.
- **FastAPI Backend (`backend/main.py`):** Exposes `/api/health`, `/api/presets`, and `/api/export`.

---

## Installation & Quickstart

### Frontend (Next.js Studio on Port 7979)

```bash
git clone https://github.com/raghav1924/shaderforge.git
cd shaderforge
npm install
npm run dev
# Live at http://localhost:7979
```

### Backend (Optional FastAPI Service on Port 8000)

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r backend/requirements.txt
uvicorn backend.main:app --port 8000
```

---

## License

MIT License. Crafted by **[Jatin Sharma](https://jatinsh.netlify.app/)**.
