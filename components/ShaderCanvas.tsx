'use client';

import React, { useEffect, useRef } from 'react';
import { hexToRgbNorm, ShaderUniforms, VERTEX_SHADER_SOURCE } from '@/lib/shaders';

interface ShaderCanvasProps {
  fragmentShader: string;
  uniforms: ShaderUniforms;
  paused?: boolean;
  className?: string;
}

export function ShaderCanvas({
  fragmentShader,
  uniforms,
  paused = false,
  className = ''
}: ShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uniformsRef = useRef(uniforms);
  uniformsRef.current = uniforms;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'high-performance' });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentShader);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const locTime = gl.getUniformLocation(program, 'u_time');
    const locRes = gl.getUniformLocation(program, 'u_resolution');
    const locMouse = gl.getUniformLocation(program, 'u_mouse');
    const locSpeed = gl.getUniformLocation(program, 'u_speed');
    const locScale = gl.getUniformLocation(program, 'u_scale');
    const locGrain = gl.getUniformLocation(program, 'u_grain');
    const locMouseStr = gl.getUniformLocation(program, 'u_mouse_strength');
    const locColA = gl.getUniformLocation(program, 'u_color_a');
    const locColB = gl.getUniformLocation(program, 'u_color_b');
    const locColBg = gl.getUniformLocation(program, 'u_color_bg');

    let mouseX = 0.5;
    let mouseY = 0.5;
    let isVisible = true;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left) / Math.max(1, rect.width);
      mouseY = 1.0 - (e.clientY - rect.top) / Math.max(1, rect.height);
    };
    canvas.addEventListener('pointermove', onPointerMove);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    let rafId = 0;
    let elapsed = 0;
    let last = performance.now();

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!isVisible) return;
      if (!pausedRef.current && !reducedMotion) {
        elapsed += dt;
      }

      const u = uniformsRef.current;
      const [ar, ag, ab] = hexToRgbNorm(u.colorA);
      const [br, bg, bb] = hexToRgbNorm(u.colorB);
      const [bgr, bgg, bgb] = hexToRgbNorm(u.colorBg);

      gl.uniform1f(locTime, elapsed);
      gl.uniform2f(locRes, canvas.width, canvas.height);
      gl.uniform2f(locMouse, mouseX, mouseY);
      gl.uniform1f(locSpeed, u.speed);
      gl.uniform1f(locScale, u.scale);
      gl.uniform1f(locGrain, u.grain);
      gl.uniform1f(locMouseStr, u.mouseStrength);
      gl.uniform3f(locColA, ar, ag, ab);
      gl.uniform3f(locColB, br, bg, bb);
      gl.uniform3f(locColBg, bgr, bgg, bgb);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onPointerMove);
      ro.disconnect();
      io.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [fragmentShader]);

  return (
    <canvas
      ref={canvasRef}
      style={{ backgroundColor: uniforms.colorBg }}
      className={`block h-full w-full ${className}`}
    />
  );
}
