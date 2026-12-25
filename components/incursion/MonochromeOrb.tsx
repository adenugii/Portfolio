"use client";

import React, { useEffect, useRef } from "react";
import type { MutableRefObject } from "react";
import type { IncursionLiveState } from "@/components/incursion/incursion-state";

/**
 * Unified Planetary Incursion + Fused Cursor-Reactive Monochrome Orb Engine:
 *
 * - Mathematically guaranteed 1:1 circles on ALL mobile & desktop screens:
 *   sizes WebGL backing buffer strictly from `canvas.clientWidth / clientHeight`
 *   via ResizeObserver on `h-[100lvh] w-full` (eliminating mobile oval stretching!)
 * - Mobile-optimized: 2-octave 3D FBM, 0.9 DPR, and true GPU idle sleep when
 *   scrolling mid-page sections (Works / Craft / Story)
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
uniform float uLowQuality;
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
  int oct = uLowQuality > 0.5 ? 2 : 4;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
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

vec4 renderPlanet(vec2 p, vec2 center, float radius, float sideSign, float isLightWorldPlanet, float closeness) {
  vec2 local = p - center;
  float dist = length(local);
  float px = 2.6 / min(uResolution.x, uResolution.y);

  // Direction facing the oncoming planet (where atmospheric scattering blazes brightest!)
  vec2 dir2 = dist > 0.0001 ? local / dist : vec2(-sideSign, 0.0);
  vec2 lightDir2 = normalize(vec2(-sideSign, 0.16 * sideSign));
  float sunSide = smoothstep(-0.35, 0.92, dot(dir2, lightDir2));
  float shadowSideMask = 1.0 - sunSide;

  // Volumetric multi-scale Rayleigh atmosphere (ZERO sharp compass outline lines!)
  float outerDist = max(dist - radius, 0.0);
  // Tight dense inner atmospheric horizon glow hugging the sphere
  float innerAtmo = exp(-outerDist * 26.0) * (0.45 + sunSide * 0.55 + closeness * 0.35);
  // Wide soft diffused outer exosphere mist tapering smoothly into space
  float outerHaze = exp(-outerDist * 6.2) * (0.18 + sunSide * 0.34 + closeness * 0.25);
  // Velvety dark shadow penumbra cast softly behind the dark side of the planet
  float darkPenumbra = exp(-outerDist * 8.5) * shadowSideMask * 0.34;

  if (dist >= radius) {
    // Sun-facing side emits luminous silver-white atmospheric mist; dark side casts soft obsidian shadow
    float lightAtmoA = clamp(innerAtmo * 0.72 + outerHaze * 0.55, 0.0, 1.0);
    float darkAtmoA = clamp(darkPenumbra * (1.0 - uInvert * 0.65), 0.0, 0.6);
    float auraAlpha = clamp(lightAtmoA + darkAtmoA, 0.0, 1.0);
    vec3 brightAtmo = mix(vec3(0.88), vec3(1.0), sunSide * 0.7 + closeness * 0.3);
    vec3 darkAtmo = vec3(0.05);
    vec3 col = mix(darkAtmo, brightAtmo, lightAtmoA / max(lightAtmoA + darkAtmoA, 0.0001));
    return vec4(col, auraAlpha);
  }

  vec2 nxy = local / radius;
  float nz = sqrt(max(1.0 - dot(nxy, nxy), 0.0001));
  vec3 N = vec3(nxy, nz);

  // Directional illumination coming from the oncoming collision axis
  vec3 L = normalize(vec3(-sideSign * (0.9 + closeness * 0.45), 0.16 * sideSign, 0.38));
  float diff = clamp(dot(N, L), 0.0, 1.0);
  // Smooth volumetric Fresnel limb scattering (no hard artificial ring!)
  float limb = pow(1.0 - nz, 3.2);
  float horizonMist = pow(1.0 - nz, 1.8) * 0.22;
  float facingLimb = limb * sunSide;

  vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 26.0);

  vec3 col;
  if (uLowQuality > 0.5) {
    // MOBILE RETINA ECLIPSE SPHERES (Silky volumetric atmosphere, ZERO blotchy noise, full Retina sharpness)
    float latFlow = sin(N.y * 5.0 + uTime * 0.3 * sideSign) * 0.035;

    if (isLightWorldPlanet < 0.5) {
      vec3 obsidianCore = vec3(0.025) + vec3(0.09) * smoothstep(0.0, 0.85, diff) + vec3(latFlow);
      col = obsidianCore
        + vec3(0.96) * (horizonMist * sunSide + facingLimb * (0.85 + closeness * 0.65) + spec * 0.24);
    } else {
      float terminator = smoothstep(0.02, 0.75, diff);
      vec3 porcelain = mix(vec3(0.06), vec3(0.93), 0.16 + terminator * 0.84) + vec3(latFlow);
      col = mix(porcelain, vec3(0.035), limb * shadowSideMask * 0.78);
      col += vec3(1.0) * (facingLimb * (0.55 + closeness * 0.75) + spec * 0.3);
    }
  } else {
    // DESKTOP VOLUMETRIC ATMOSPHERIC PLANETS
    vec3 spinN = vec3(
      N.x * cos(uTime * 0.14 * sideSign) - N.z * sin(uTime * 0.14 * sideSign),
      N.y,
      N.x * sin(uTime * 0.14 * sideSign) + N.z * cos(uTime * 0.14 * sideSign)
    );
    float bands = fbm3(spinN * vec3(2.2, 5.2, 2.2) + vec3(sideSign * 3.1, 0.0, uTime * 0.05));
    float surfaceTex = smoothstep(-0.55, 0.65, bands);

    if (isLightWorldPlanet < 0.5) {
      vec3 darkBody = mix(vec3(0.02), vec3(0.14), surfaceTex);
      vec3 litEdge = mix(vec3(0.28), vec3(0.96), pow(diff, 1.45));
      col = mix(darkBody, litEdge, diff * 0.48)
        + vec3(0.96) * (horizonMist * sunSide + facingLimb * (0.78 + closeness * 0.7) + spec * 0.2);
    } else {
      vec3 paleBody = mix(vec3(0.30), vec3(0.90), surfaceTex);
      float shadowSide = smoothstep(0.04, 0.78, diff);
      col = mix(vec3(0.05), paleBody, 0.22 + shadowSide * 0.78);
      col = mix(col, vec3(0.03), limb * shadowSideMask * 0.78);
      col += vec3(1.0) * (facingLimb * (0.5 + closeness * 0.78) + spec * 0.24);
    }
  }

  // Soft horizon transition blending the sphere seamlessly into its outer atmosphere
  float edgeAA = smoothstep(radius, radius - px * 2.4, dist);
  float atmoEdge = clamp(innerAtmo * 0.72 + outerHaze * 0.55 + darkPenumbra * 0.4, 0.0, 1.0);
  float alpha = clamp(max(edgeAA, atmoEdge), 0.0, 1.0);
  return vec4(clamp(col, 0.0, 1.0), alpha);
}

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

  if (uOrbOpacity > 0.002) {
    vec4 orb = renderFusedOrb(rawUv);
    float oa = orb.a * uOrbOpacity;
    accRgb = orb.rgb * oa;
    accA = oa;
  }

  if (uPlanetsOpacity > 0.002) {
    float approach = clamp(uIncursion / 0.49, 0.0, 1.0);
    float grav = pow(approach, 1.45);

    float isPortrait = step(uResolution.x, uResolution.y);
    float aspectX = uResolution.x / max(uResolution.y, 1.0);
    float aspectY = uResolution.y / max(uResolution.x, 1.0);

    vec2 startPosLandscape = vec2(clamp(aspectX * 0.92, 1.12, 1.62), 0.12);
    vec2 startPosPortrait = vec2(0.54, clamp(aspectY * 0.56, 0.88, 1.28));
    vec2 startPos = mix(startPosLandscape, startPosPortrait, isPortrait);

    float startRadius = mix(clamp(aspectX * 0.29, 0.40, 0.49), 0.45, isPortrait);
    vec2 posOffset = mix(startPos, vec2(0.04, 0.0), grav);
    float radius = mix(startRadius, startRadius * 1.16, grav);

    vec4 pLeft = renderPlanet(rawUv, vec2(-posOffset.x, posOffset.y), radius, -1.0, 0.0, grav);
    vec4 pRight = renderPlanet(rawUv, vec2(posOffset.x, -posOffset.y), radius, 1.0, 1.0, grav);

    vec3 pRgb = pRight.rgb * pRight.a * uPlanetsOpacity;
    float pA = pRight.a * uPlanetsOpacity;
    float leftA = pLeft.a * uPlanetsOpacity;
    pRgb = pLeft.rgb * leftA + pRgb * (1.0 - leftA);
    pA = leftA + pA * (1.0 - leftA);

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

    const view = {
      width: Math.max(1, canvas.clientWidth || window.innerWidth),
      height: Math.max(1, canvas.clientHeight || window.innerHeight),
    };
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

    const getOrbSize = () => (view.width < view.height ? 0.8 : 0.88);

    const toOrb = (x: number, y: number): [number, number] => {
      const side = Math.min(view.width, view.height);
      const scale = 1 / (getOrbSize() * (1 + state.pulse));
      const ux = ((x - view.width / 2) / side) * 2 * scale;
      const uy = ((view.height / 2 - y) / side) * 2 * scale;
      const sin = Math.sin(state.rotation);
      const cos = Math.cos(state.rotation);
      return [cos * ux - sin * uy, sin * ux + cos * uy];
    };

    // Match rendered CSS box strictly via clientWidth/clientHeight so planets & orb are ALWAYS 100% circular!
    // Mobile analytical Eclipse worlds have ZERO 3D FBM loops, so they run buttery smooth at crisp Retina DPR!
    const resize = () => {
      const cssW = Math.max(1, canvas.clientWidth || window.innerWidth);
      const cssH = Math.max(1, canvas.clientHeight || window.innerHeight);
      const ratio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 1.6);
      view.width = cssW;
      view.height = cssH;
      const w = Math.max(1, Math.round(cssW * ratio));
      const h = Math.max(1, Math.round(cssH * ratio));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced || stateRef.current.orbStrength < 0.05) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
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
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    let raf = 0;
    let last = performance.now();
    let lastBurstNonce = stateRef.current.burstNonce;
    let clearedWhenIdle = false;

    const frame = (now: number) => {
      if (document.hidden) {
        last = now;
        raf = requestAnimationFrame(frame);
        return;
      }

      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;

      const live = stateRef.current;

      if (live.burstNonce !== lastBurstNonce) {
        lastBurstNonce = live.burstNonce;
        state.pulseSpeed += 1.25;
        state.kick = 2.8;
        state.echo = 0;
      }

      // True zero-GPU sleep while scrolling mid-page content (Works / Craft / Story)
      if (
        live.orbStrength <= 0.005 &&
        live.planetsStrength <= 0.005 &&
        live.shockwave <= 0.005
      ) {
        if (!clearedWhenIdle) {
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          clearedWhenIdle = true;
        }
        raf = requestAnimationFrame(frame);
        return;
      }
      clearedWhenIdle = false;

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
      gl.uniform1f(u.uLowQuality, isMobile ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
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
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
}
