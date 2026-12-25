"use client";

import React, { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import type { IncursionLiveState } from "@/components/incursion/incursion-state";

/**
 * Monochrome WebGL2 Galaxy star-particle field adapted directly from
 * ReactBits Galaxy.
 *
 * Mobile-optimized:
 * - Dynamic layer count (2 layers on mobile vs 4 on desktop) and capped DPR
 * - Uses `h-[100lvh] w-full` + ResizeObserver measuring `clientWidth/clientHeight`
 *   so stars stay perfectly round on every viewport
 */

const MAX_LAYERS = 4;

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
uniform float uTime;
uniform vec2 uResolution;
uniform float uGloss;
uniform float uDepth;
uniform float uDensity;
uniform float uSpeed;
uniform vec2 uMouse;
uniform float uStarGlow;
uniform float uFlareGain;
uniform float uSquash;
uniform float uTwinkleIntensity;
uniform float uRotationAngle;
uniform float uRepulsionStrength;
uniform float uMouseActiveFactor;
uniform float uWarp;
uniform float uReveal;
uniform float uInvert;
uniform float uOpacity;
uniform int uLayers;
out vec4 outColor;

#define MAT45 mat2(0.7071, -0.7071, 0.7071, 0.7071)
#define PERIOD 3.0

float Hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float tri(float x) {
  return abs(fract(x) * 2.0 - 1.0);
}

float tris(float x) {
  float t = fract(x);
  return 1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0));
}

float trisn(float x) {
  float t = fract(x);
  return 2.0 * (1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0))) - 1.0;
}

float Star(vec2 uv, float flare, vec2 radial, float invReach) {
  float along = dot(uv, radial);
  float d = sqrt(max(dot(uv, uv) - uSquash * along * along, 0.000001));
  float m = uStarGlow / d;
  float rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * flare * uFlareGain;
  uv *= MAT45;
  rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * 0.3 * flare * uFlareGain;
  m *= smoothstep(1.0, 0.2, d * invReach);
  m *= mix(1.0, smoothstep(1.0, 0.55, length(uv) * invReach), min(uWarp * 4.0, 1.0));
  return m;
}

float StarLayer(vec2 uv, vec2 radial, vec2 repelAt, float pushCells, float spread) {
  float col = 0.0;
  vec2 gv = fract(uv) - 0.5;
  vec2 id = floor(uv);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(float(x), float(y));
      vec2 si = id + offset;
      float seed = Hash21(si);
      float size = fract(seed * 345.32);
      float glossLocal = tri(uGloss / (PERIOD * seed + 1.0));
      float flareSize = smoothstep(0.88, 1.0, size) * glossLocal;
      float shade = mix(0.62, 1.0, Hash21(si + 7.0));

      vec2 pad = vec2(
        tris(seed * 34.0 + uTime * uSpeed / 10.0),
        tris(seed * 38.0 + uTime * uSpeed / 30.0)
      ) - 0.5;

      vec2 away = si + 0.5 + pad - repelAt;
      float dist = length(away);
      float q = dist * spread;
      float cells = pushCells * exp(-q * q);
      float moved = cells * inversesqrt(1.0 + cells * cells * 2.78);
      vec2 shift = away * (moved / max(dist, 0.0001));
      float invReach = 1.0 / (1.0 - moved);

      float star = Star(gv - offset - pad - shift, flareSize, radial, invReach);
      float twinkle = trisn(uTime * uSpeed + seed * 6.2831) * 0.5 + 1.0;
      twinkle = mix(1.0, twinkle, uTwinkleIntensity);
      col += star * twinkle * size * shade;
    }
  }
  return col;
}

void main() {
  vec2 focalPx = vec2(0.5, 0.5) * uResolution;
  float minDim = min(uResolution.x, uResolution.y);
  vec2 uv = (gl_FragCoord.xy - focalPx) / minDim;

  vec2 repelAt = (uMouse * uResolution - focalPx) / minDim;
  float strength = max(uRepulsionStrength, 0.0);
  float push = strength * 0.05 * uMouseActiveFactor;
  float radius = 0.16 + 0.04 * strength;

  vec2 radial = length(uv) > 0.0001 ? normalize(uv) : vec2(1.0, 0.0);
  float ca = cos(uRotationAngle);
  float sa = sin(uRotationAngle);
  mat2 rot = mat2(ca, -sa, sa, ca);
  uv = rot * uv;
  radial = rot * radial;
  repelAt = rot * repelAt;

  float energy = 0.0;
  float layersF = float(uLayers);
  for (int k = 0; k < ${MAX_LAYERS}; k++) {
    if (k >= uLayers) break;
    float i = float(k) / layersF;
    float depth = fract(i + uDepth);
    float scale = mix(18.0 * uDensity, 0.65 * uDensity, depth);
    float fade = depth * smoothstep(1.0, 0.9, depth);
    vec2 offset = vec2(i * 453.32);
    energy += StarLayer(uv * scale + offset, radial, repelAt * scale + offset, push * scale, 1.0 / (scale * radius)) * fade;
  }
  energy *= uReveal;

  float lit = energy * smoothstep(0.0, 0.25, energy);
  float lightCov = pow(min(lit * 1.4, 1.0), 1.25) * 0.88 * uOpacity;
  vec4 lightOut = vec4(vec3(0.04) * lightCov, lightCov);

  float darkAlpha = min(smoothstep(0.0, 0.28, energy), 1.0) * 0.92 * uOpacity;
  vec3 starCol = vec3(min(energy * 1.15, 1.0));
  vec4 darkOut = vec4(starCol * darkAlpha, darkAlpha);

  outColor = mix(lightOut, darkOut, uInvert);
}`;

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export function IncursionGalaxy({
  stateRef,
}: {
  stateRef: MutableRefObject<IncursionLiveState>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobile =
      window.innerWidth < 768 ||
      (window.matchMedia?.("(pointer: coarse)").matches ?? false);

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: isMobile ? "low-power" : "high-performance",
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
      gl.deleteShader(sh);
      return null;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "aPosition");
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const u: Record<string, WebGLUniformLocation | null> = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const info = gl.getActiveUniform(program, i);
      if (info) u[info.name] = gl.getUniformLocation(program, info.name);
    }

    const buffer = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const pointer = { x: 0.5, y: 0.5, inside: false };
    const state = {
      time: 0,
      gloss: 0,
      depth: 0,
      angle: 0,
      mx: 0.5,
      my: 0.5,
      active: 0,
      boost: 0,
      reveal: reduced ? 1 : 0,
    };

    // Always match rendered CSS dimensions so stars stay 100% circular
    const resize = () => {
      const cssW = Math.max(1, canvas.clientWidth || window.innerWidth);
      const cssH = Math.max(1, canvas.clientHeight || window.innerHeight);
      const ratio = isMobile ? 0.8 : Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(cssW * ratio));
      const h = Math.max(1, Math.round(cssH * ratio));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const locate = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (clientX - rect.left) / Math.max(1, rect.width);
      pointer.y = 1 - (clientY - rect.top) / Math.max(1, rect.height);
      pointer.inside = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") locate(e.clientX, e.clientY);
    };
    const onPointerDown = () => {
      if (!reduced) state.boost = Math.min(1.4, state.boost + 0.65);
    };
    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) locate(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      pointer.inside = false;
    };
    const onPointerLeave = () => {
      pointer.inside = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    let raf = 0;
    let last = performance.now();
    let lastBurstNonce = stateRef.current.burstNonce;

    const frame = (now: number) => {
      if (document.hidden) {
        last = now;
        raf = requestAnimationFrame(frame);
        return;
      }

      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;

      const live = stateRef.current;
      const motion = reduced ? 0 : 1;

      if (state.reveal < 1) {
        state.reveal = Math.min(1, state.reveal + dt / 1.8);
      }

      if (live.burstNonce !== lastBurstNonce) {
        lastBurstNonce = live.burstNonce;
        state.boost = Math.min(1.8, state.boost + 1.3);
      }
      const scrollWarp = Math.min(1.2, Math.abs(live.velocity) / 3800);
      const activeBoost = Math.max(state.boost, scrollWarp + live.shockwave * 0.9);

      const starSpeed = 0.42;
      const speed = 0.9;
      const flight = starSpeed / 10;
      state.time += dt * motion;
      state.gloss += dt * flight * motion;
      state.depth += dt * flight * speed * motion * (1 + activeBoost * 12);
      state.angle += dt * 0.04 * motion;
      state.boost *= Math.exp(-dt * 1.6);
      if (state.boost < 0.001) state.boost = 0;

      const follow = 1 - Math.exp(-dt / 0.28);
      const engaged = pointer.inside && !reduced;
      if (engaged) {
        state.mx += (pointer.x - state.mx) * follow;
        state.my += (pointer.y - state.my) * follow;
      }
      state.active += ((engaged ? 1 : 0) - state.active) * follow;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vao);

      const stretch = 1 + activeBoost * 4.5;
      const glowIntensity = isMobile ? 0.38 : 0.34;
      const fade = Math.min(1, state.reveal / 0.35);

      gl.uniform1f(u.uTime, state.time);
      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform1f(u.uGloss, state.gloss);
      gl.uniform1f(u.uDepth, state.depth);
      gl.uniform1f(u.uDensity, isMobile ? 0.9 : 1.05);
      gl.uniform1f(u.uSpeed, speed);
      gl.uniform2f(u.uMouse, state.mx, state.my);
      gl.uniform1f(u.uStarGlow, (0.048 * glowIntensity) / Math.pow(stretch, 0.6));
      gl.uniform1f(u.uFlareGain, glowIntensity * 0.85);
      gl.uniform1f(u.uSquash, 1 - 1 / (stretch * stretch));
      gl.uniform1f(u.uTwinkleIntensity, 0.35);
      gl.uniform1f(u.uRotationAngle, state.angle);
      gl.uniform1f(u.uRepulsionStrength, 2.4);
      gl.uniform1f(u.uMouseActiveFactor, state.active);
      gl.uniform1f(u.uWarp, activeBoost);
      gl.uniform1f(u.uReveal, fade * fade * (3 - 2 * fade));
      gl.uniform1f(u.uInvert, live.invert);
      gl.uniform1f(u.uOpacity, 0.86);
      gl.uniform1i(u.uLayers, isMobile ? 2 : 4);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
    };
  }, [stateRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[2] h-[100lvh] w-full"
    />
  );
}
