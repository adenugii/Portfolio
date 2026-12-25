"use client";

import React, { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import type { IncursionLiveState } from "@/components/incursion/incursion-state";

/**
 * Unified Planetary Incursion + Fused Cursor-Reactive Monochrome Orb Engine:
 *
 * - Hero Opening (scroll = 0): ZERO center orb. Two colossal 3D monochrome
 *   planets (Obsidian World left, Alabaster Eclipse World right) already float
 *   far apart on opposite edges, subtly alive with cursor parallax & rotation.
 * - Scroll Approach (0 -> 0.49): Those exact two planets accelerate smoothly
 *   inward until their atmospheres graze, ignite a white-hot contact seam,
 *   and smash dead-center into a double planetary shockwave.
 * - Post-Impact Fusion (0.52+) & Contact Finale: The fused Luminous White
 *   ReactBits Orb (rock-steady, zero jitter, spring cursor reach) glows calmly!
 */

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform float uRotation;
uniform vec2 uReach;
uniform float uNear;
uniform float uAwake;
uniform float uScale;
uniform float uWobble;
uniform float uGlow;
uniform float uBleed;
uniform float uHighlight;
uniform float uSwirl;
uniform float uOrbit;
uniform vec2 uEcho;
uniform float uPlanetsOpacity;
uniform float uOrbOpacity;
uniform float uTrail;
uniform float uInvert;
uniform float uIncursion;
uniform float uShockwave;
out vec4 outColor;

vec3 hash33(vec3 p3) {
  p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
  p3 += dot(p3, p3.yxz + 19.19);
  return -1.0 + 2.0 * fract(vec3(p3.x + p3.y, p3.x + p3.z, p3.y + p3.z) * p3.zyx);
}

float snoise3(vec3 p) {
  const float K1 = 0.333333333;
  const float K2 = 0.166666667;
  vec3 i = floor(p + (p.x + p.y + p.z) * K1);
  vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
  vec3 e = step(vec3(0.0), d0 - d0.yzx);
  vec3 i1 = e * (1.0 - e.zxy);
  vec3 i2 = 1.0 - e.zxy * (1.0 - e);
  vec3 d1 = d0 - (i1 - K2);
  vec3 d2 = d0 - (i2 - K1);
  vec3 d3 = d0 - 0.5;
  vec4 h = max(0.6 - vec4(dot(d0, d0), dot(d1, d1), dot(d2, d2), dot(d3, d3)), 0.0);
  vec4 n = h * h * h * h * vec4(
    dot(d0, hash33(i)),
    dot(d1, hash33(i + i1)),
    dot(d2, hash33(i + i2)),
    dot(d3, hash33(i + 1.0))
  );
  return dot(vec4(31.316), n);
}

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * snoise3(p);
    p *= 2.05;
    a *= 0.5;
  }
  return v;
}

float light1(float intensity, float attenuation, float dist) {
  return intensity / (1.0 + dist * attenuation);
}

float light2(float intensity, float attenuation, float dist) {
  return intensity / (1.0 + dist * dist * attenuation);
}

// Render a 3D-shaded colliding monochrome planet sphere with atmospheric eclipse corona
vec4 renderPlanet(vec2 p, vec2 center, float radius, float sideSign, float isLightWorldPlanet, float closeness) {
  vec2 local = p - center;
  float dist = length(local);

  // Outer gravitational atmosphere + crisp orbital ring halo
  float outerDist = max(dist - radius, 0.0);
  float corona = exp(-outerDist * 9.5) * (0.55 + closeness * 0.45);
  float orbitRing = exp(-abs(dist - radius * 1.075) * 44.0) * (0.42 + closeness * 0.45);

  if (dist >= radius) {
    float auraAlpha = clamp(corona * 0.68 + orbitRing * 0.72, 0.0, 1.0);
    vec3 rimTint = mix(vec3(0.05), vec3(0.95), isLightWorldPlanet * 0.55 + uInvert * 0.45);
    vec3 coronaCol = mix(vec3(0.08), vec3(0.92), clamp(uInvert + orbitRing * 0.5, 0.0, 1.0));
    return vec4(mix(rimTint, coronaCol, 0.5), auraAlpha);
  }

  // Real 3D sphere normal
  vec2 nxy = local / radius;
  float nz = sqrt(max(1.0 - dot(nxy, nxy), 0.0001));
  vec3 N = vec3(nxy, nz);

  // Slowly rotating planetary cloud bands & tectonic crust
  vec3 spinN = vec3(
    N.x * cos(uTime * 0.14 * sideSign) - N.z * sin(uTime * 0.14 * sideSign),
    N.y,
    N.x * sin(uTime * 0.14 * sideSign) + N.z * cos(uTime * 0.14 * sideSign)
  );
  float bands = fbm3(spinN * vec3(2.4, 4.2, 2.4) + vec3(sideSign * 3.1, 0.0, uTime * 0.05));
  float surfaceTex = smoothstep(-0.45, 0.55, bands);

  // Rim illumination coming from the opposing collision axis
  vec3 L = normalize(vec3(-sideSign * (0.88 + closeness * 0.5), 0.18 * sideSign, 0.42));
  float diff = clamp(dot(N, L), 0.0, 1.0);
  float fresnel = pow(1.0 - nz, 2.8);
  float facingRim = fresnel * smoothstep(-0.15, 0.85, dot(normalize(vec2(nxy.x, nxy.y * 0.5)), vec2(-sideSign, 0.0)));

  vec3 col;
  if (isLightWorldPlanet < 0.5) {
    // PLANET I (LEFT): Deep Obsidian World with stark silver-white impact crescent
    vec3 darkBody = mix(vec3(0.025), vec3(0.16), surfaceTex);
    vec3 litEdge = mix(vec3(0.32), vec3(0.96), pow(diff, 1.5));
    col = mix(darkBody, litEdge, diff * 0.52) + vec3(0.92) * (fresnel * 0.45 + facingRim * (0.55 + closeness * 0.72));
  } else {
    // PLANET II (RIGHT): Cracked Alabaster / Silver World with stark obsidian eclipse shadow
    vec3 paleBody = mix(vec3(0.18), vec3(0.84), surfaceTex);
    float shadowSide = smoothstep(0.05, 0.78, diff);
    col = mix(vec3(0.04), paleBody, 0.25 + shadowSide * 0.75);
    col = mix(col, vec3(0.02), fresnel * (1.0 - smoothstep(-0.2, 0.5, -sideSign * nxy.x)) * 0.85);
    col += vec3(1.0) * facingRim * (0.35 + closeness * 0.85);
  }

  float edgeAA = smoothstep(radius, radius - 0.012, dist);
  float alpha = clamp(max(edgeAA, corona * 0.72), 0.0, 1.0);
  return vec4(clamp(col, 0.0, 1.0), alpha);
}

// Render the fused, rock-steady cursor-reactive ReactBits Monochrome Orb
vec4 renderFusedOrb(vec2 rawUv) {
  vec2 uv = rawUv * uScale;
  float s = sin(uRotation);
  float c = cos(uRotation);
  uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

  float rawLen = length(uv);
  vec2 dir = rawLen > 0.0001 ? uv / rawLen : vec2(1.0, 0.0);
  float reachAmount = length(uReach);
  vec2 reachDir = reachAmount > 0.00001 ? uReach / reachAmount : vec2(1.0, 0.0);
  float facing = exp((dot(dir, reachDir) - 1.0) * 3.2);
  float len = max(rawLen - reachAmount * facing * smoothstep(0.22, 0.68, rawLen), 0.0);
  uv = dir * len;

  float ang = atan(dir.y, dir.x);
  float invLen = len > 0.0 ? 1.0 / len : 0.0;
  float near = facing * uNear;

  float n0 = snoise3(vec3(uv * 0.55, uTime * 0.35)) * 0.5 + 0.5;
  float r0 = mix(0.8 - 0.03 * uWobble, 0.8 + 0.03 * uWobble, n0);
  float d0 = distance(uv, (r0 * invLen) * uv);
  float v0 = light1(1.0, 10.5 / uGlow, d0);
  v0 *= smoothstep(r0 * 1.045, r0, len);

  float reach = max(uBleed, 0.05);
  float innerFade = smoothstep(r0 * (1.0 - 0.22 * reach), r0 * (1.0 - 0.05 * reach), len);
  v0 *= innerFade;
  float body = smoothstep(0.8 - 0.22 * reach, 0.8, len);
  float cl = cos(ang + uSwirl) * 0.5 + 0.5;

  vec2 pos = vec2(cos(uOrbit), sin(uOrbit)) * r0;
  float d = distance(uv, pos);
  vec2 head = vec2(cos(uOrbit), sin(uOrbit));
  float lag = atan(head.x * dir.y - head.y * dir.x, dot(dir, head));
  float trail = uTrail > 0.0 ? smoothstep(0.0, 0.35, lag) * exp(-max(lag, 0.0) * 2.6 / uTrail) : 0.0;
  float v1 = (light2(1.5, 5.2, d) + trail * 0.65) * uHighlight;
  v1 *= light1(1.0, 48.0, d0);

  float v2 = smoothstep(1.0, mix(0.62, 1.0, n0 * 0.4), len);
  float band = v0 * v2 * body;
  float heat = pow(clamp(band / 0.8, 0.0, 1.0), 3.0);
  float bloom = light2(1.0, 150.0 / uGlow, max(len - r0, 0.0)) * smoothstep(0.36, 0.0, len - r0) * step(r0, len);

  float echoD = abs(len - r0 - uEcho.x);
  float echo = light1(1.0, 62.0, echoD) * smoothstep(0.12, 0.0, echoD) * uEcho.y;

  float ringEnergy = clamp(band * (1.0 + uAwake + near * 0.42) + heat * (0.28 + near * 0.32) + bloom * 0.16 + echo * 0.85, 0.0, 1.0);
  float specEnergy = clamp(v1 * v2 * body, 0.0, 1.0);

  vec3 lightRgb = mix(vec3(0.03), vec3(0.24), cl);
  lightRgb = mix(lightRgb, vec3(0.72), clamp(specEnergy * 0.85 + heat * 0.25, 0.0, 0.85));
  float lightAlpha = clamp(ringEnergy * 1.15 + specEnergy * 0.42, 0.0, 1.0);

  vec3 darkRgb = mix(vec3(0.98), vec3(0.54), cl);
  darkRgb = clamp(darkRgb + vec3(specEnergy * 0.9 + heat * 0.35), 0.0, 1.0);
  float darkAlpha = clamp(ringEnergy * 1.1 + specEnergy * 0.65, 0.0, 1.0);

  vec3 rgb = mix(lightRgb, darkRgb, uInvert);
  float alpha = mix(lightAlpha, darkAlpha, uInvert);
  return vec4(rgb, alpha);
}

void main() {
  vec2 rawUv = (gl_FragCoord.xy - uResolution * 0.5) / min(uResolution.x, uResolution.y) * 2.0;

  vec3 accRgb = vec3(0.0);
  float accA = 0.0;

  // 1. FUSED CURSOR-REACTIVE ORB (only post-impact fusion & Contact finale — NEVER on Hero start!)
  if (uOrbOpacity > 0.002) {
    vec4 orb = renderFusedOrb(rawUv);
    float oa = orb.a * uOrbOpacity;
    accRgb = orb.rgb * oa;
    accA = oa;
  }

  // 2. TWO DISTANT COLLIDING PLANETS (visible immediately on Hero scroll = 0!)
  if (uPlanetsOpacity > 0.002) {
    float approach = clamp(uIncursion / 0.49, 0.0, 1.0);
    float grav = pow(approach, 1.45);

    // Portrait mobile uses dramatic Top-Left <-> Bottom-Right diagonal approach so the
    // center chasm stays wide open for the Hero title on narrow screens!
    float isPortrait = step(uResolution.x, uResolution.y);
    float aspectX = uResolution.x / max(uResolution.y, 1.0);
    float aspectY = uResolution.y / max(uResolution.x, 1.0);

    vec2 startPosLandscape = vec2(clamp(aspectX * 0.86, 1.05, 1.54), 0.14);
    vec2 startPosPortrait = vec2(0.54, clamp(aspectY * 0.62, 0.92, 1.38));
    vec2 startPos = mix(startPosLandscape, startPosPortrait, isPortrait);

    float startRadius = mix(clamp(aspectX * 0.32, 0.44, 0.55), 0.48, isPortrait);
    vec2 posOffset = mix(startPos, vec2(0.04, 0.0), grav);
    float radius = mix(startRadius, startRadius * 1.18, grav);

    // Planets stay rock-steady against cursor movement (driven strictly by scroll incursion)
    vec4 pLeft = renderPlanet(rawUv, vec2(-posOffset.x, posOffset.y), radius, -1.0, 0.0, grav);
    vec4 pRight = renderPlanet(rawUv, vec2(posOffset.x, -posOffset.y), radius, 1.0, 1.0, grav);

    vec3 pRgb = pRight.rgb * pRight.a * uPlanetsOpacity;
    float pA = pRight.a * uPlanetsOpacity;
    float leftA = pLeft.a * uPlanetsOpacity;
    pRgb = pLeft.rgb * leftA + pRgb * (1.0 - leftA);
    pA = leftA + pA * (1.0 - leftA);

    // Blazing vertical contact seam as the two planetary rims crush together
    float contact = smoothstep(0.55, 0.98, grav);
    float seamX = exp(-abs(rawUv.x) * mix(16.0, 38.0, contact));
    float seamY = exp(-abs(rawUv.y) * mix(2.2, 1.4, contact));
    float impactCore = exp(-length(rawUv) * 3.8) * pow(contact, 1.6);
    float seamGlow = clamp((seamX * seamY * 0.95 + impactCore * 1.1) * contact * uPlanetsOpacity, 0.0, 1.0);

    vec3 seamCol = mix(vec3(0.05), vec3(1.0), smoothstep(0.25, 0.85, contact));
    pRgb = mix(pRgb, seamCol, seamGlow);
    pA = clamp(pA + seamGlow * 0.9, 0.0, 1.0);

    accRgb = pRgb + accRgb * (1.0 - pA);
    accA = pA + accA * (1.0 - pA);
  }

  // 3. DOUBLE PLANETARY SHOCKWAVE RING RIGHT AFTER DETONATION
  if (uShockwave > 0.001 && uShockwave < 0.999) {
    float rDist = length(rawUv);
    float env = sin(uShockwave * 3.14159);
    float r1 = uShockwave * 2.45;
    float r2 = max(uShockwave - 0.11, 0.0) * 2.2;
    float ring1 = exp(-abs(rDist - r1) * 18.0) * env;
    float ring2 = exp(-abs(rDist - r2) * 26.0) * env * 0.65;
    float sAlpha = clamp((ring1 + ring2) * 0.92, 0.0, 1.0);
    vec3 sCol = mix(vec3(0.06), vec3(1.0), uInvert);
    accRgb = sCol * sAlpha + accRgb * (1.0 - sAlpha);
    accA = clamp(sAlpha + accA * (1.0 - sAlpha), 0.0, 1.0);
  }

  float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  float finalAlpha = clamp(accA + dither, 0.0, 1.0);
  vec3 finalPremult = clamp(accRgb, 0.0, finalAlpha);

  outColor = vec4(finalPremult, finalAlpha);
}`;

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export function MonochromeOrb({
  stateRef,
}: {
  stateRef: MutableRefObject<IncursionLiveState>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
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

    const view = { width: window.innerWidth, height: window.innerHeight };
    const pointer = { x: view.width / 2, y: view.height / 2, inside: false };
    const state = {
      time: 0,
      swirl: 0,
      orbit: 0,
      echo: 1,
      rotation: 0,
      hover: 0,
      near: 0,
      reachX: 0,
      reachY: 0,
      reachSpeedX: 0,
      reachSpeedY: 0,
      pulse: 0,
      pulseSpeed: 0,
      kick: 0,
    };

    const getOrbSize = () => (view.width < view.height ? 0.82 : 0.88);

    const toOrb = (x: number, y: number): [number, number] => {
      const side = Math.min(view.width, view.height);
      const scale = 1 / (getOrbSize() * (1 + state.pulse));
      const ux = ((x - view.width / 2) / side) * 2 * scale;
      const uy = ((view.height / 2 - y) / side) * 2 * scale;
      const sin = Math.sin(state.rotation);
      const cos = Math.cos(state.rotation);
      return [cos * ux - sin * uy, sin * ux + cos * uy];
    };

    const resize = () => {
      const isMobile = window.innerWidth < 768;
      const ratio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
      view.width = Math.max(1, window.innerWidth);
      view.height = Math.max(1, window.innerHeight);
      const w = Math.round(view.width * ratio);
      const h = Math.round(view.height * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.inside = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced || stateRef.current.orbStrength < 0.05) return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const [px, py] = toOrb(pointer.x, pointer.y);
      if (Math.hypot(px, py) > 1.25) return;
      state.pulseSpeed += 0.85;
      state.kick = 2.0;
      state.echo = 0;
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    let raf = 0;
    let last = performance.now();
    let lastBurstNonce = stateRef.current.burstNonce;

    const frame = (now: number) => {
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;
      resize();

      const live = stateRef.current;

      if (live.burstNonce !== lastBurstNonce) {
        lastBurstNonce = live.burstNonce;
        state.pulseSpeed += 1.25;
        state.kick = 2.8;
        state.echo = 0;
      }

      if (
        live.orbStrength <= 0.005 &&
        live.planetsStrength <= 0.005 &&
        live.shockwave <= 0.005
      ) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        raf = requestAnimationFrame(frame);
        return;
      }

      const motion = reduced ? 0 : 1;
      const [px, py] = toOrb(pointer.x, pointer.y);
      const distance = Math.hypot(px, py);
      const region =
        pointer.inside && motion ? clamp((1.65 - distance) / 0.55, 0, 1) : 0;
      const zone = region * region * (3 - 2 * region);
      const aimed = zone * clamp((distance - 0.12) / 0.45, 0, 1);
      const near = zone > 0.35;

      state.hover += (zone - state.hover) * (1 - Math.exp(-dt / 0.16));
      const hoverIntensity = 1.25;
      const reach = 0.085 * hoverIntensity * aimed;
      const goalX = distance > 0.0001 ? (px / distance) * reach : 0;
      const goalY = distance > 0.0001 ? (py / distance) * reach : 0;
      state.reachSpeedX += (72 * (goalX - state.reachX) - 8 * state.reachSpeedX) * dt;
      state.reachSpeedY += (72 * (goalY - state.reachY) - 8 * state.reachSpeedY) * dt;
      state.reachX += state.reachSpeedX * dt;
      state.reachY += state.reachSpeedY * dt;
      state.near += (aimed * hoverIntensity - state.near) * (1 - Math.exp(-dt / 0.12));

      const step = dt * 0.75 * motion;
      state.time += step;
      state.swirl += step * 1.6 * (1 + state.kick);
      state.echo = Math.min(1, state.echo + dt / 1.15);
      state.rotation += dt * 0.24 * state.hover * motion;

      const aim = Math.atan2(py, px);
      if (near && motion) {
        const delta = Math.atan2(
          Math.sin(aim - state.orbit),
          Math.cos(aim - state.orbit)
        );
        state.orbit += delta * (1 - Math.exp(-dt * 7));
      } else {
        state.orbit -= step * 0.85;
      }
      state.orbit = Math.atan2(Math.sin(state.orbit), Math.cos(state.orbit));

      state.pulseSpeed += (-170 * state.pulse - 11 * state.pulseSpeed) * dt;
      state.pulse += state.pulseSpeed * dt;
      state.kick *= Math.exp(-dt * 2.4);

      const effectiveSize = getOrbSize() * (1 + state.pulse);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vao);

      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform1f(u.uTime, state.time);
      gl.uniform1f(u.uRotation, state.rotation);
      gl.uniform2f(u.uReach, state.reachX, state.reachY);
      gl.uniform1f(u.uNear, state.near);
      gl.uniform1f(u.uAwake, state.hover * hoverIntensity * 0.2);
      gl.uniform1f(u.uScale, 1 / effectiveSize);
      gl.uniform1f(u.uWobble, 0.04);
      gl.uniform1f(u.uGlow, 1.05);
      gl.uniform1f(u.uBleed, 0.95);
      gl.uniform1f(u.uHighlight, 1.15);
      gl.uniform1f(u.uSwirl, state.swirl);
      gl.uniform1f(u.uOrbit, state.orbit);
      gl.uniform2f(
        u.uEcho,
        state.echo * 0.55,
        state.echo < 1 ? (1 - state.echo) * (1 - state.echo) : 0
      );
      gl.uniform1f(u.uPlanetsOpacity, live.planetsStrength);
      gl.uniform1f(u.uOrbOpacity, live.orbStrength);
      gl.uniform1f(u.uTrail, 1.1);
      gl.uniform1f(u.uInvert, live.invert);
      gl.uniform1f(u.uIncursion, live.incursion);
      gl.uniform1f(u.uShockwave, live.shockwave);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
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
      className="pointer-events-none fixed inset-0 z-[5] h-screen w-screen"
    />
  );
}
