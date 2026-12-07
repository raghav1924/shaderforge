'use client';

import React, { useEffect, useState } from 'react';
import { ShaderCanvas } from '@/components/ShaderCanvas';
import { generateReactComponentCode, SHADER_PRESETS, ShaderUniforms } from '@/lib/shaders';

function CrosshairCorners() {
  return (
    <>
      <span className="pointer-events-none absolute -bottom-[7px] -left-[5px] select-none font-mono text-[11px] leading-none text-neutral-400 dark:text-neutral-600">
        +
      </span>
      <span className="pointer-events-none absolute -bottom-[7px] -right-[5px] select-none font-mono text-[11px] leading-none text-neutral-400 dark:text-neutral-600">
        +
      </span>
    </>
  );
}

export default function ShaderForgePage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [uniforms, setUniforms] = useState<ShaderUniforms>(SHADER_PRESETS[0].uniforms);
  const [paused, setPaused] = useState(false);
  const [showOverlayText, setShowOverlayText] = useState(true);
  const [codeTab, setCodeTab] = useState<'react' | 'glsl' | 'css'>('react');
  const [darkMode, setDarkMode] = useState(true);
  const [copied, setCopied] = useState(false);

  const active = SHADER_PRESETS[activeIdx];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const selectPreset = (idx: number) => {
    setActiveIdx(idx);
    setUniforms(SHADER_PRESETS[idx].uniforms);
  };

  const exportedCode =
    codeTab === 'react'
      ? generateReactComponentCode(active, uniforms)
      : codeTab === 'glsl'
        ? active.fragmentShader
        : `.shader-fallback {\n  background: radial-gradient(circle at 25% 25%, ${uniforms.colorA}33, transparent 55%),\n              radial-gradient(circle at 80% 75%, ${uniforms.colorB}33, transparent 55%),\n              ${uniforms.colorBg};\n}`;

  const copyCode = () => {
    navigator.clipboard?.writeText(exportedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="mx-auto min-h-screen max-w-6xl border-x border-neutral-200/90 bg-[#F7F7F5] dark:border-[#2A2A34] dark:bg-[#15151A]">
      {/* Navbar */}
      <header className="relative flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 bg-[#F7F7F5]/90 px-6 py-4 backdrop-blur-sm md:px-10 dark:border-[#2A2A34] dark:bg-[#15151A]/90">
        <CrosshairCorners />

        <a href="#" className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-neutral-950 font-mono text-xs font-bold text-sky-400 dark:bg-white dark:text-neutral-950">
            SF
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-neutral-950 dark:text-white">
            ShaderForge
          </span>
          <span className="rounded-full border border-neutral-200 px-2 py-0.5 font-mono text-[10px] tracking-wider text-neutral-500 uppercase dark:border-[#2A2A34]">
            GLSL · v1.0
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-xs font-medium text-neutral-500 md:flex dark:text-neutral-400">
          <a href="#studio" className="transition-colors hover:text-neutral-950 dark:hover:text-white">
            Shader Studio
          </a>
          <a href="#export" className="transition-colors hover:text-neutral-950 dark:hover:text-white">
            Export Code
          </a>
          <a href="#features" className="transition-colors hover:text-neutral-950 dark:hover:text-white">
            Architecture
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/raghav1924/shaderforge"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 dark:border-[#2A2A34] dark:bg-[#1B1B22] dark:text-neutral-200"
          >
            GitHub ↗
          </a>
          <button
            onClick={() => setDarkMode((v) => !v)}
            aria-label="Toggle theme"
            className="grid h-8 w-8 place-items-center rounded-full border border-neutral-200 bg-white text-xs text-neutral-700 dark:border-[#2A2A34] dark:bg-[#1B1B22] dark:text-neutral-200"
          >
            {darkMode ? '☀' : '☾'}
          </button>
        </div>
      </header>

      {/* 01 // Hero */}
      <section className="relative grid grid-cols-1 items-end gap-8 border-b border-neutral-200 px-6 py-14 md:grid-cols-[1fr_auto] md:px-10 dark:border-[#2A2A34]">
        <CrosshairCorners />
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 font-mono text-[11px] tracking-wider text-neutral-600 uppercase dark:border-[#2A2A34] dark:bg-[#1B1B22] dark:text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>01 // WEBGL FRAGMENT STUDIO · NEXT.JS + FASTAPI</span>
          </div>
          <h1 className="mt-5 max-w-2xl text-3xl font-bold tracking-tight text-neutral-950 sm:text-5xl sm:leading-[1.08] dark:text-white">
            Living WebGL shader backgrounds with zero runtime bloat.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-500 sm:text-base dark:text-neutral-400">
            Tune GPU fragment shaders interactively, preview hero typography over live motion, and export clean React + WebGL components or raw GLSL.
          </p>
        </div>
        <div className="flex gap-2.5">
          <a
            href="#studio"
            className="rounded-full bg-neutral-950 px-5 py-2.5 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950"
          >
            Open Studio ↓
          </a>
          <a
            href="#export"
            className="rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-xs font-medium text-neutral-700 dark:border-[#2A2A34] dark:bg-[#1B1B22] dark:text-neutral-200"
          >
            Export TSX
          </a>
        </div>
      </section>

      <div className="ruler-ticks border-b border-neutral-200 dark:border-[#2A2A34]" />

      {/* 02 // Interactive Shader Stage + Uniform Controls */}
      <section id="studio" className="relative border-b border-neutral-200 px-6 py-12 md:px-10 dark:border-[#2A2A34]">
        <CrosshairCorners />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] tracking-widest text-neutral-500 uppercase">
              02 // INTERACTIVE_WEBGL_STAGE · {active.category.toUpperCase()}
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">{active.name}</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {SHADER_PRESETS.map((p, i) => (
              <button
                key={p.id}
                onClick={() => selectPreset(i)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  i === activeIdx
                    ? 'border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950'
                    : 'border-neutral-200 bg-white text-neutral-600 dark:border-[#2A2A34] dark:bg-[#1B1B22] dark:text-neutral-300'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Live WebGL Canvas */}
        <div className="relative mt-6 h-[340px] w-full overflow-hidden rounded-2xl border border-neutral-200 sm:h-[420px] dark:border-[#2A2A34]">
          <ShaderCanvas fragmentShader={active.fragmentShader} uniforms={uniforms} paused={paused} />

          {showOverlayText && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-black/15 px-6 text-center">
              <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 font-mono text-[10px] tracking-widest text-white/90 uppercase backdrop-blur-md">
                Move cursor across canvas
              </span>
              <h3 className="mt-4 max-w-xl text-2xl font-bold tracking-tight text-white drop-shadow sm:text-4xl">
                {active.tagline}
              </h3>
            </div>
          )}

          <div className="absolute bottom-3 right-3 flex gap-2">
            <button
              onClick={() => setShowOverlayText((v) => !v)}
              className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md hover:bg-black/70"
            >
              {showOverlayText ? 'Hide Hero Overlay' : 'Show Hero Overlay'}
            </button>
            <button
              onClick={() => setPaused((v) => !v)}
              className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md hover:bg-black/70"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
          </div>
        </div>

        {/* Uniform Controls */}
        <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:grid-cols-2 lg:grid-cols-6 dark:border-[#2A2A34] dark:bg-[#1B1B22]">
          <label className="space-y-1.5 text-xs">
            <span className="flex justify-between font-mono text-[11px] text-neutral-500">
              <span>SPEED</span>
              <span>{uniforms.speed.toFixed(2)}</span>
            </span>
            <input
              type="range"
              min={0.1}
              max={2.0}
              step={0.05}
              value={uniforms.speed}
              onChange={(e) => setUniforms({ ...uniforms, speed: Number(e.target.value) })}
              className="w-full accent-sky-400"
            />
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="flex justify-between font-mono text-[11px] text-neutral-500">
              <span>SCALE</span>
              <span>{uniforms.scale.toFixed(1)}</span>
            </span>
            <input
              type="range"
              min={0.8}
              max={5.0}
              step={0.1}
              value={uniforms.scale}
              onChange={(e) => setUniforms({ ...uniforms, scale: Number(e.target.value) })}
              className="w-full accent-sky-400"
            />
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="flex justify-between font-mono text-[11px] text-neutral-500">
              <span>GRAIN</span>
              <span>{uniforms.grain.toFixed(2)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={0.12}
              step={0.01}
              value={uniforms.grain}
              onChange={(e) => setUniforms({ ...uniforms, grain: Number(e.target.value) })}
              className="w-full accent-sky-400"
            />
          </label>

          <label className="space-y-1.5 text-xs">
            <span className="flex justify-between font-mono text-[11px] text-neutral-500">
              <span>MOUSE</span>
              <span>{uniforms.mouseStrength.toFixed(2)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={1.0}
              step={0.05}
              value={uniforms.mouseStrength}
              onChange={(e) => setUniforms({ ...uniforms, mouseStrength: Number(e.target.value) })}
              className="w-full accent-sky-400"
            />
          </label>

          <label className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2 font-mono text-[11px] dark:border-[#2A2A34]">
            <span>COLOR A</span>
            <input
              type="color"
              value={uniforms.colorA}
              onChange={(e) => setUniforms({ ...uniforms, colorA: e.target.value })}
              className="h-6 w-8 cursor-pointer bg-transparent"
            />
          </label>

          <label className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2 font-mono text-[11px] dark:border-[#2A2A34]">
            <span>COLOR B</span>
            <input
              type="color"
              value={uniforms.colorB}
              onChange={(e) => setUniforms({ ...uniforms, colorB: e.target.value })}
              className="h-6 w-8 cursor-pointer bg-transparent"
            />
          </label>
        </div>
      </section>

      {/* 03 // Code Export */}
      <section id="export" className="relative border-b border-neutral-200 px-6 py-12 md:px-10 dark:border-[#2A2A34]">
        <CrosshairCorners />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-neutral-200 bg-white p-1 dark:border-[#2A2A34] dark:bg-[#1B1B22]">
            {(
              [
                ['react', 'React + WebGL TSX'],
                ['glsl', 'Raw GLSL Fragment'],
                ['css', 'CSS Fallback']
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setCodeTab(k)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  codeTab === k
                    ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                    : 'text-neutral-500'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            onClick={copyCode}
            className="rounded-full border border-neutral-200 bg-white px-4 py-1.5 font-mono text-xs dark:border-[#2A2A34] dark:bg-[#1B1B22]"
          >
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
        </div>

        <pre className="mt-4 max-h-[340px] overflow-auto rounded-2xl border border-neutral-200 bg-white p-5 font-mono text-xs leading-relaxed dark:border-[#2A2A34] dark:bg-[#1B1B22]">
          <code>{exportedCode}</code>
        </pre>
      </section>

      {/* 04 // Bento Highlights */}
      <section id="features" className="px-6 py-14 md:px-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#2A2A34] dark:bg-[#1B1B22]">
            <h3 className="text-sm font-semibold">IntersectionObserver Auto-Pause</h3>
            <p className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
              Automatically halts the WebGL render loop when scrolled off-screen to protect mobile battery.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#2A2A34] dark:bg-[#1B1B22]">
            <h3 className="text-sm font-semibold">Reduced-Motion &amp; CSS Fallback</h3>
            <p className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
              Respects `prefers-reduced-motion` and provides instant radial CSS fallbacks before first paint.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-[#2A2A34] dark:bg-[#1B1B22]">
            <h3 className="text-sm font-semibold">FastAPI Preset &amp; Export API</h3>
            <p className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">
              Includes a lightweight Python FastAPI backend (`backend/main.py`) for preset sharing and codegen.
            </p>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 px-6 py-6 font-mono text-[11px] tracking-widest text-neutral-500 uppercase md:px-10 dark:border-[#2A2A34]">
        <span>SHADERFORGE // NEXT.JS + WEBGL + FASTAPI</span>
        <span>MIT LICENSE · JATIN SHARMA</span>
      </footer>
    </div>
  );
}
