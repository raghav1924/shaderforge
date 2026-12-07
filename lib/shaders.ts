export interface ShaderUniforms {
  speed: number;
  scale: number;
  grain: number;
  mouseStrength: number;
  colorA: string;
  colorB: string;
  colorBg: string;
}

export interface ShaderPreset {
  id: string;
  name: string;
  category: 'Aurora' | 'Glass' | 'Dither' | 'Spatial' | 'Plasma' | 'Retro';
  tagline: string;
  description: string;
  uniforms: ShaderUniforms;
  fragmentShader: string;
}

export const VERTEX_SHADER_SOURCE = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export const SHADER_PRESETS: ShaderPreset[] = [
  {
    id: 'liquid-aurora',
    name: 'Liquid Aurora Mesh',
    category: 'Aurora',
    tagline: 'Organic curl-wave silk waves with pointer attraction',
    description:
      'Multi-layered trigonometric curl waves producing smooth iridescent aurora ribbons with optional film grain.',
    uniforms: {
      speed: 0.75,
      scale: 2.2,
      grain: 0.04,
      mouseStrength: 0.35,
      colorA: '#38bdf8',
      colorB: '#a855f7',
      colorBg: '#09090f'
    },
    fragmentShader: `precision highp float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_speed;
uniform float u_scale;
uniform float u_grain;
uniform float u_mouse_strength;
uniform vec3 u_color_a;
uniform vec3 u_color_b;
uniform vec3 u_color_bg;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = (u_mouse - 0.5) * u_mouse_strength;
  uv += m * 0.45;
  float t = u_time * u_speed;

  vec2 p = uv * u_scale;
  for (int i = 1; i < 5; i++) {
    float fi = float(i);
    p.x += 0.35 / fi * sin(fi * 2.2 * p.y + t + 0.4 * fi);
    p.y += 0.35 / fi * cos(fi * 2.0 * p.x + t * 0.85);
  }

  float wave = 0.5 + 0.5 * sin(p.x + p.y + t * 0.4);
  float glow = smoothstep(0.15, 0.9, wave);
  vec3 col = mix(u_color_bg, u_color_a, glow * 0.78);
  col = mix(col, u_color_b, smoothstep(0.45, 1.0, sin(p.y * 1.4 - t) * 0.5 + 0.5) * 0.72);

  float g = (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col + g, 0.0, 1.0), 1.0);
}`
  },
  {
    id: 'chromatic-prism',
    name: 'Chromatic Prism Glass',
    category: 'Glass',
    tagline: 'Refractive spectral dispersion & liquid caustics',
    description:
      'Simulates optical dispersion across RGB channels over a smooth radial glass lens reactive to cursor position.',
    uniforms: {
      speed: 0.65,
      scale: 2.6,
      grain: 0.03,
      mouseStrength: 0.5,
      colorA: '#10b981',
      colorB: '#38bdf8',
      colorBg: '#070a12'
    },
    fragmentShader: `precision highp float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_speed;
uniform float u_scale;
uniform float u_grain;
uniform float u_mouse_strength;
uniform vec3 u_color_a;
uniform vec3 u_color_b;
uniform vec3 u_color_bg;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

float caustic(vec2 p, float t) {
  return sin(p.x * 3.1 + t) * cos(p.y * 2.7 - t * 0.8) + sin(length(p) * 4.2 - t * 1.3) * 0.5;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = (u_mouse - 0.5) * u_mouse_strength;
  float t = u_time * u_speed;
  vec2 p = (uv - m * 0.6) * u_scale;

  float r = caustic(p + vec2(0.04, 0.0), t);
  float g = caustic(p, t * 1.02);
  float b = caustic(p - vec2(0.04, 0.02), t * 0.98);

  vec3 prism = vec3(
    smoothstep(-0.3, 1.0, r),
    smoothstep(-0.3, 1.0, g),
    smoothstep(-0.3, 1.0, b)
  );
  vec3 tint = mix(u_color_a, u_color_b, prism.b);
  float vig = 1.0 - smoothstep(0.3, 1.35, length(uv));
  vec3 col = mix(u_color_bg, tint * (0.45 + 0.65 * prism), vig * 0.85);
  col += (hash(gl_FragCoord.xy + fract(t) * 60.0) - 0.5) * u_grain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`
  },
  {
    id: 'obsidian-dither',
    name: 'Obsidian Bayer Dither',
    category: 'Dither',
    tagline: 'Ordered 4x4 Bayer dithering with radial plasma core',
    description:
      'Crisp retro-modern ordered dithering over a breathing monochrome/accent radial field, ideal for SaaS hero cards.',
    uniforms: {
      speed: 0.8,
      scale: 2.0,
      grain: 0.02,
      mouseStrength: 0.4,
      colorA: '#f59e0b',
      colorB: '#f43f5e',
      colorBg: '#0c0c10'
    },
    fragmentShader: `precision highp float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_speed;
uniform float u_scale;
uniform float u_grain;
uniform float u_mouse_strength;
uniform vec3 u_color_a;
uniform vec3 u_color_b;
uniform vec3 u_color_bg;

float bayer4(vec2 pos) {
  int x = int(mod(pos.x, 4.0));
  int y = int(mod(pos.y, 4.0));
  int idx = y * 4 + x;
  if (idx == 0) return 0.0/16.0;
  if (idx == 1) return 8.0/16.0;
  if (idx == 2) return 2.0/16.0;
  if (idx == 3) return 10.0/16.0;
  if (idx == 4) return 12.0/16.0;
  if (idx == 5) return 4.0/16.0;
  if (idx == 6) return 14.0/16.0;
  if (idx == 7) return 6.0/16.0;
  if (idx == 8) return 3.0/16.0;
  if (idx == 9) return 11.0/16.0;
  if (idx == 10) return 1.0/16.0;
  if (idx == 11) return 9.0/16.0;
  if (idx == 12) return 15.0/16.0;
  if (idx == 13) return 7.0/16.0;
  if (idx == 14) return 13.0/16.0;
  return 5.0/16.0;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = (u_mouse - 0.5) * u_mouse_strength;
  float t = u_time * u_speed;

  float d = length((uv - m * 0.5) * u_scale);
  float field = 0.65 * exp(-d * 1.45) + 0.25 * sin(uv.x * 4.0 + t) * cos(uv.y * 4.0 - t);
  float threshold = bayer4(floor(gl_FragCoord.xy / 3.0));
  float mask = step(threshold, clamp(field, 0.0, 1.0));

  vec3 accent = mix(u_color_a, u_color_b, 0.5 + 0.5 * sin(d * 3.0 - t));
  vec3 col = mix(u_color_bg, accent, mask * 0.88);
  gl_FragColor = vec4(col, 1.0);
}`
  },
  {
    id: 'kinetic-warp-grid',
    name: 'Kinetic Warp Grid',
    category: 'Spatial',
    tagline: 'Architectural perspective grid with mouse-bent horizon',
    description:
      'Precision coordinate grid warped by cursor gravity and pulsing horizon light, built for technical landing pages.',
    uniforms: {
      speed: 0.9,
      scale: 3.0,
      grain: 0.02,
      mouseStrength: 0.45,
      colorA: '#38bdf8',
      colorB: '#10b981',
      colorBg: '#070a10'
    },
    fragmentShader: `precision highp float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_speed;
uniform float u_scale;
uniform float u_grain;
uniform float u_mouse_strength;
uniform vec3 u_color_a;
uniform vec3 u_color_b;
uniform vec3 u_color_bg;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = (u_mouse - 0.5) * u_mouse_strength;
  float t = u_time * u_speed;

  float dist = length(uv - m * 0.6);
  vec2 warped = uv + normalize(uv - m * 0.6 + 0.001) * (0.08 / (dist + 0.22));
  vec2 gridUv = warped * u_scale * 2.2 + vec2(0.0, t * 0.5);

  vec2 cell = abs(fract(gridUv - 0.5) - 0.5) / fwidth(gridUv);
  float line = 1.0 - min(min(cell.x, cell.y), 1.0);

  vec3 lineCol = mix(u_color_a, u_color_b, 0.5 + 0.5 * sin(uv.x * 2.0 + t));
  float glow = exp(-dist * 2.2);
  vec3 col = u_color_bg + lineCol * (line * 0.48 + glow * 0.28);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`
  },
  {
    id: 'solaris-plasma',
    name: 'Solaris Metaball Field',
    category: 'Plasma',
    tagline: 'Warm champagne & amber organic metaballs',
    description:
      'Smooth distance-field metaballs drifting in zero gravity with champagne gold highlights.',
    uniforms: {
      speed: 0.7,
      scale: 2.0,
      grain: 0.035,
      mouseStrength: 0.55,
      colorA: '#e5c158',
      colorB: '#fb7185',
      colorBg: '#0b090e'
    },
    fragmentShader: `precision highp float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_speed;
uniform float u_scale;
uniform float u_grain;
uniform float u_mouse_strength;
uniform vec3 u_color_a;
uniform vec3 u_color_b;
uniform vec3 u_color_bg;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = (u_mouse - 0.5) * u_mouse_strength;
  float t = u_time * u_speed;

  vec2 c1 = vec2(sin(t * 0.9) * 0.42, cos(t * 0.7) * 0.28);
  vec2 c2 = vec2(cos(t * 0.65) * 0.48, sin(t * 1.1) * 0.32);
  vec2 c3 = m * 0.9;

  float field = 0.09 / (length(uv - c1) + 0.08) +
                0.08 / (length(uv - c2) + 0.08) +
                0.10 / (length(uv - c3) + 0.09);

  float iso = smoothstep(0.65, 1.45, field * (u_scale * 0.5));
  vec3 blend = mix(u_color_b, u_color_a, smoothstep(0.6, 1.8, field));
  vec3 col = mix(u_color_bg, blend, iso * 0.9);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`
  },
  {
    id: 'cyber-phosphor',
    name: 'Cyber Phosphor Scanline',
    category: 'Retro',
    tagline: 'CRT phosphor wavefield with subtle scanline pulse',
    description:
      'Cybercore terminal-inspired harmonic wave shader with crisp scanline modulation.',
    uniforms: {
      speed: 1.0,
      scale: 2.5,
      grain: 0.04,
      mouseStrength: 0.35,
      colorA: '#22c55e',
      colorB: '#06b6d4',
      colorBg: '#040806'
    },
    fragmentShader: `precision highp float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_speed;
uniform float u_scale;
uniform float u_grain;
uniform float u_mouse_strength;
uniform vec3 u_color_a;
uniform vec3 u_color_b;
uniform vec3 u_color_bg;

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);
  vec2 m = (u_mouse - 0.5) * u_mouse_strength;
  float t = u_time * u_speed;

  float beam = abs(uv.y - m.y * 0.5 - 0.18 * sin(uv.x * u_scale * 2.5 + t * 2.0));
  float line = 0.025 / (beam + 0.025);
  float scan = 0.85 + 0.15 * sin(gl_FragCoord.y * 1.6);

  vec3 hue = mix(u_color_a, u_color_b, 0.5 + 0.5 * sin(uv.x * 2.0 - t));
  vec3 col = u_color_bg + hue * line * scan * 0.85;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`
  }
];

export function hexToRgbNorm(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full || '000000', 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

export function generateReactComponentCode(preset: ShaderPreset, u: ShaderUniforms): string {
  return `'use client';

import React, { useEffect, useRef } from 'react';

// ${preset.name} — Generated by ShaderForge
const FRAG = \`${preset.fragmentShader}\`;

export function ${preset.id.replace(/(^|-)([a-z])/g, (_, __, c) => c.toUpperCase())}Bg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl');
    if (!gl) return;
    // Defaults: speed=${u.speed}, scale=${u.scale}, grain=${u.grain}, colorA="${u.colorA}", colorB="${u.colorB}"
    // Attach FRAG & animate via requestAnimationFrame with IntersectionObserver
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ backgroundColor: '${u.colorBg}' }}
      className="h-full w-full block"
    />
  );
}`;
}
