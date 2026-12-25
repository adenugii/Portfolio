"use client";

import React, { useEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import type { IncursionLiveState } from "@/components/incursion/incursion-state";

/**
 * Monochrome Navier-Stokes interactive smoke & ink engine adapted from
 * ReactBits SplashCursor.
 *
 * Mobile-optimized:
 * - Adaptive fluid simulation quality (48 sim / 360 dye / 6 pressure passes /
 *   0.75 DPR / 2-octave FBM on mobile vs 96 / 1024 / 16 / 1.5 DPR / 4-octave on desktop)
 * - Uses `h-[100lvh] w-full` and sizes strictly from `canvas.clientWidth / clientHeight`
 *   via ResizeObserver so mobile URL-bar collapse never stretches or flashes white gaps
 * - Syncs document root background color with live polarity to prevent overscroll flash
 */

const VERTEX = `#version 300 es
precision highp float;
in vec2 aPosition;
uniform vec2 texelSize;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const HEADER = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`;

const SHADERS: Record<string, string> = {
  copy: `uniform sampler2D uTexture;
void main() {
  outColor = texture(uTexture, vUv);
}`,
  clear: `uniform sampler2D uTexture;
uniform float value;
void main() {
  outColor = value * texture(uTexture, vUv);
}`,
  ambientSeed: `uniform sampler2D uTarget;
uniform float aspectRatio;
uniform float uTime;
uniform float uStrength;
uniform float uLowQuality;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  int oct = uLowQuality > 0.5 ? 2 : 4;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
    v += amp * noise(p);
    p = rot * p * 2.02;
    amp *= 0.48;
  }
  return v;
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(aspectRatio, 1.0);
  float dist = length(p);
  vec2 q = vec2(
    fbm(p * 2.1 + vec2(uTime * 0.09, -uTime * 0.06)),
    fbm(p * 2.1 + vec2(3.7, 1.9) + vec2(-uTime * 0.07, uTime * 0.08))
  );
  float n = fbm(p * 2.6 + q * 1.85 + vec2(uTime * 0.04, -uTime * 0.03));
  float ring = smoothstep(0.16, 0.82, dist);
  float targetSmoke = smoothstep(0.30, 0.80, n) * (0.16 + ring * 0.58);

  vec3 base = texture(uTarget, vUv).rgb;
  float addAmt = max(targetSmoke - base.r, 0.0) * uStrength;
  outColor = vec4(base + vec3(addAmt), 1.0);
}`,
  ambientFlow: `uniform sampler2D uVelocity;
uniform float aspectRatio;
uniform float uTime;
uniform float uForce;

void main() {
  vec2 p = (vUv - 0.5) * vec2(aspectRatio, 1.0);
  vec2 swirl = vec2(
    sin(p.y * 3.4 + uTime * 0.35) + cos(p.x * 2.2 - uTime * 0.28) * 0.5,
    cos(p.x * 3.1 - uTime * 0.32) - sin(p.y * 2.4 + uTime * 0.25) * 0.5
  );
  vec2 vel = texture(uVelocity, vUv).xy + swirl * uForce;
  outColor = vec4(clamp(vel, -1000.0, 1000.0), 0.0, 1.0);
}`,
  splat: `uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 pointA;
uniform vec2 pointB;
uniform float radius;
void main() {
  vec2 scale = vec2(aspectRatio, 1.0);
  vec2 pa = (vUv - pointA) * scale;
  vec2 ba = (pointB - pointA) * scale;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0);
  vec2 d = pa - ba * h;
  vec3 base = texture(uTarget, vUv).xyz;
  outColor = vec4(base + exp(-dot(d, d) / radius) * color, 1.0);
}`,
  burst: `uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform float strength;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  float dist = length(d);
  vec2 direction = d / max(dist, 0.00001);
  float angle = atan(d.y, d.x);
  float petals = 0.78 + 0.22 * sin(angle * 5.0 + seed) * sin(angle * 3.0 - seed * 1.7);
  vec2 twist = vec2(-direction.y, direction.x) * 0.36 * sin(angle * 4.0 + seed * 2.3);
  float falloff = exp(-dot(d, d) / radius) * dist / sqrt(radius);
  outColor = vec4(texture(uTarget, vUv).xy + (direction * petals + twist) * falloff * strength, 0.0, 1.0);
}`,
  crown: `uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform vec3 colorA;
uniform vec3 colorB;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  vec3 ink = exp(-dot(d, d) / (radius * 0.45)) * colorA;
  for (int i = 0; i < 7; i++) {
    float index = float(i);
    float angle = seed + index * 0.8975979 + sin(seed * 3.0 + index * 1.9) * 0.35;
    float reach = sqrt(radius) * (0.78 + 0.45 * fract(sin(seed * 7.1 + index * 3.7) * 43.7));
    float drop = radius * (0.09 + 0.12 * fract(sin(seed * 2.9 + index * 5.3) * 31.9));
    vec2 q = d - vec2(cos(angle), sin(angle)) * reach;
    ink += exp(-dot(q, q) / drop) * mix(colorA, colorB, fract(index * 0.37 + 0.2));
  }
  outColor = vec4(texture(uTarget, vUv).xyz + ink, 1.0);
}`,
  advection: `uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  outColor = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,
  divergence: `uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,
  curl: `uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  outColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,
  vorticity: `uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main() {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 velocity = texture(uVelocity, vUv).xy + force * dt;
  outColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}`,
  pressure: `uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  outColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,
  gradient: `uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  outColor = vec4(velocity, 0.0, 1.0);
}`,
  display: `uniform sampler2D uTexture;
uniform sampler2D uVelocity;
uniform vec2 texelSize;
uniform vec2 uResolution;
uniform float uTime;
uniform float uInvert;
uniform float uShockwave;
uniform float uLowQuality;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  int oct = uLowQuality > 0.5 ? 2 : 4;
  for (int i = 0; i < 4; i++) {
    if (i >= oct) break;
    v += amp * noise(p);
    p = rot * p * 2.04;
    amp *= 0.48;
  }
  return v;
}

void main() {
  vec2 aspectP = (gl_FragCoord.xy - 0.5 * uResolution) / min(uResolution.x, uResolution.y);
  float dist = length(aspectP);

  float waveR = uShockwave * 1.72;
  float waveBand = exp(-abs(dist - waveR) * 14.0) * sin(uShockwave * 3.14159);
  vec2 dir = dist > 0.001 ? aspectP / dist : vec2(0.0);
  vec2 sampleUv = clamp(vUv - dir * waveBand * 0.028, 0.0, 1.0);

  vec2 vel = texture(uVelocity, sampleUv).xy;
  float velMag = clamp(length(vel) * 0.0045, 0.0, 1.0);
  vec2 velWarp = clamp(vel * 0.0018, vec2(-0.18), vec2(0.18));

  vec3 c = max(texture(uTexture, sampleUv).rgb, 0.0);
  float shade = 1.0;
  if (uLowQuality < 0.5) {
    float dx = length(texture(uTexture, vR).rgb) - length(texture(uTexture, vL).rgb);
    float dy = length(texture(uTexture, vT).rgb) - length(texture(uTexture, vB).rgb);
    vec3 n = normalize(vec3(dx, dy, length(texelSize) * 1.3));
    shade = clamp(n.z + 0.68, 0.68, 1.0);
  }
  float fluidDensity = clamp(max(c.r, max(c.g, c.b)) * shade, 0.0, 2.0);

  vec2 sp = aspectP - velWarp * 1.5;
  float billow;
  if (uLowQuality > 0.5) {
    // Fast single-warp smoke on mobile GPUs
    vec2 q = vec2(fbm(sp * 1.85 + vec2(uTime * 0.08, -uTime * 0.06)));
    float smoke = fbm(sp * 2.2 + q * 1.35 + vec2(uTime * 0.04, -uTime * 0.03));
    billow = smoothstep(0.28, 0.80, smoke);
  } else {
    vec2 q = vec2(
      fbm(sp * 1.95 + vec2(uTime * 0.09, -uTime * 0.07) - velWarp),
      fbm(sp * 1.95 + vec2(4.2, 1.7) + vec2(-uTime * 0.07, uTime * 0.08) + velWarp * 0.7)
    );
    float smoke = fbm(sp * 2.4 + q * 1.9 + vec2(uTime * 0.05, -uTime * 0.04));
    billow = smoothstep(0.30, 0.84, smoke);
  }

  float perimeterMask = smoothstep(0.22, 1.05, dist);
  float ambientSmoke = billow * (0.14 + perimeterMask * 0.42);
  float churn = velMag * 0.26 * (0.5 + billow * 0.5);

  float combinedSmoke = clamp(ambientSmoke * 0.65 + (1.0 - exp(-2.3 * fluidDensity)) * 0.82 + churn, 0.0, 1.0);
  float blastRing = smoothstep(0.032, 0.004, abs(dist - waveR)) * sin(uShockwave * 3.14159) * 0.78;

  float whiteLuma = 0.968 - combinedSmoke * 0.76 - blastRing * 0.68;
  float blackLuma = 0.035 + combinedSmoke * 0.48 + blastRing * 0.85;

  float finalLuma = clamp(mix(whiteLuma, blackLuma, uInvert), 0.025, 0.985);
  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 60.0) - 0.5) / 255.0;

  outColor = vec4(vec3(clamp(finalLuma + grain, 0.0, 1.0)), 1.0);
}`,
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

interface FboTarget {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  texelX: number;
  texelY: number;
  attach: (unit: number) => number;
}

interface DoubleTarget {
  read: FboTarget;
  write: FboTarget;
  width: number;
  height: number;
  texelX: number;
  texelY: number;
  swap: () => void;
}

export function IncursionSplashSmoke({
  stateRef,
}: {
  stateRef: MutableRefObject<IncursionLiveState>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobile =
      window.innerWidth < 768 ||
      (window.matchMedia?.("(pointer: coarse)").matches ?? false);

    const SIM_RES = isMobile ? 48 : 96;
    const DYE_RES = isMobile ? 360 : 1024;
    const PRESSURE_ITERATIONS = isMobile ? 6 : 16;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: isMobile ? "low-power" : "high-performance",
    });
    if (!gl) {
      setFallback(true);
      return;
    }

    gl.getExtension("EXT_color_buffer_float");
    gl.getExtension("EXT_color_buffer_half_float");

    const renderable = (internal: number, format: number) => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        internal,
        4,
        4,
        0,
        format,
        gl.HALF_FLOAT,
        null
      );
      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      );
      const complete =
        gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(texture);
      return complete;
    };

    const rgba = { internal: gl.RGBA16F, format: gl.RGBA };
    if (!renderable(rgba.internal, rgba.format)) {
      setFallback(true);
      return;
    }
    const rg = renderable(gl.RG16F, gl.RG)
      ? { internal: gl.RG16F, format: gl.RG }
      : rgba;
    const r = renderable(gl.R16F, gl.RED)
      ? { internal: gl.R16F, format: gl.RED }
      : rg;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vertex = compile(gl.VERTEX_SHADER, VERTEX);
    if (!vertex) {
      setFallback(true);
      return;
    }

    const programs: Record<
      string,
      { program: WebGLProgram; uniforms: Record<string, WebGLUniformLocation | null> }
    > = {};

    let broken = false;
    for (const [name, body] of Object.entries(SHADERS)) {
      const fragment = compile(gl.FRAGMENT_SHADER, HEADER + body);
      const program = gl.createProgram();
      if (!fragment || !program) {
        broken = true;
        break;
      }
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.bindAttribLocation(program, 0, "aPosition");
      gl.linkProgram(program);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        broken = true;
        gl.deleteProgram(program);
        break;
      }
      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(program, i);
        if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
      }
      programs[name] = { program, uniforms };
    }
    gl.deleteShader(vertex);

    if (broken) {
      Object.values(programs).forEach((item) => gl.deleteProgram(item.program));
      setFallback(true);
      return;
    }

    const buffer = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const targets = new Set<FboTarget>();

    const createTarget = (
      width: number,
      height: number,
      format: { internal: number; format: number },
      filter: number
    ): FboTarget => {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        format.internal,
        width,
        height,
        0,
        format.format,
        gl.HALF_FLOAT,
        null
      );
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      );
      gl.viewport(0, 0, width, height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const target: FboTarget = {
        texture,
        fbo,
        width,
        height,
        texelX: 1 / width,
        texelY: 1 / height,
        attach: (unit: number) => {
          gl.activeTexture(gl.TEXTURE0 + unit);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return unit;
        },
      };
      targets.add(target);
      return target;
    };

    const destroyTarget = (target: FboTarget) => {
      gl.deleteFramebuffer(target.fbo);
      gl.deleteTexture(target.texture);
      targets.delete(target);
    };

    const reshape = (
      target: FboTarget,
      width: number,
      height: number,
      format: { internal: number; format: number }
    ) => {
      gl.bindTexture(gl.TEXTURE_2D, target.texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        format.internal,
        width,
        height,
        0,
        format.format,
        gl.HALF_FLOAT,
        null
      );
      target.width = width;
      target.height = height;
      target.texelX = 1 / width;
      target.texelY = 1 / height;
    };

    const createDouble = (
      width: number,
      height: number,
      format: { internal: number; format: number },
      filter: number
    ): DoubleTarget => {
      const pair: DoubleTarget = {
        read: createTarget(width, height, format, filter),
        write: createTarget(width, height, format, filter),
        width,
        height,
        texelX: 1 / width,
        texelY: 1 / height,
        swap: () => {
          const cur = pair.read;
          pair.read = pair.write;
          pair.write = cur;
        },
      };
      return pair;
    };

    const use = (name: string) => {
      const item = programs[name];
      gl.useProgram(item.program);
      return item.uniforms;
    };

    const blit = (target: FboTarget | null) => {
      if (target) {
        gl.viewport(0, 0, target.width, target.height);
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      } else {
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const resizeDouble = (
      pair: DoubleTarget,
      width: number,
      height: number,
      format: { internal: number; format: number },
      filter: number,
      keep: boolean
    ) => {
      if (keep) {
        const next = createTarget(width, height, format, filter);
        const u = use("copy");
        gl.uniform1i(u.uTexture, pair.read.attach(0));
        blit(next);
        destroyTarget(pair.read);
        pair.read = next;
      } else {
        reshape(pair.read, width, height, format);
      }
      reshape(pair.write, width, height, format);
      pair.width = width;
      pair.height = height;
      pair.texelX = 1 / width;
      pair.texelY = 1 / height;
    };

    const resolution = (base: number) => {
      const w = gl.drawingBufferWidth;
      const h = gl.drawingBufferHeight;
      const aspect = Math.max(w, h) / Math.max(1, Math.min(w, h));
      const short = Math.round(base);
      const long = Math.round(base * aspect);
      return w > h ? { width: long, height: short } : { width: short, height: long };
    };

    // Always measure real rendered CSS box (clientWidth/clientHeight) so aspect ratio is ALWAYS 1:1
    const fit = () => {
      const cssW = Math.max(1, canvas.clientWidth || window.innerWidth);
      const cssH = Math.max(1, canvas.clientHeight || window.innerHeight);
      const ratio = isMobile ? 0.72 : Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(cssW * ratio));
      const height = Math.max(1, Math.round(cssH * ratio));
      if (canvas.width === width && canvas.height === height) return false;
      canvas.width = width;
      canvas.height = height;
      return true;
    };

    const getSizes = () => {
      const shortSide = Math.min(gl.drawingBufferWidth, gl.drawingBufferHeight);
      return {
        sim: resolution(SIM_RES),
        ink: resolution(Math.max(SIM_RES, Math.min(DYE_RES, shortSide))),
      };
    };

    fit();
    const init = getSizes();
    const dye = createDouble(init.ink.width, init.ink.height, rgba, gl.LINEAR);
    const velocity = createDouble(init.sim.width, init.sim.height, rg, gl.LINEAR);
    const pressure = createDouble(init.sim.width, init.sim.height, r, gl.NEAREST);
    const divergence = createTarget(init.sim.width, init.sim.height, r, gl.NEAREST);
    const curl = createTarget(init.sim.width, init.sim.height, r, gl.NEAREST);

    const resize = () => {
      if (!fit()) return;
      const next = getSizes();
      if (dye.width !== next.ink.width || dye.height !== next.ink.height) {
        resizeDouble(dye, next.ink.width, next.ink.height, rgba, gl.LINEAR, true);
      }
      if (velocity.width !== next.sim.width || velocity.height !== next.sim.height) {
        resizeDouble(velocity, next.sim.width, next.sim.height, rg, gl.LINEAR, true);
        resizeDouble(pressure, next.sim.width, next.sim.height, r, gl.NEAREST, false);
        reshape(divergence, next.sim.width, next.sim.height, r);
        reshape(curl, next.sim.width, next.sim.height, r);
      }
    };

    const radiusFor = (scale: number) => {
      const aspect = canvas.width / Math.max(1, canvas.height);
      return ((0.24 * scale) / 100) * (aspect > 1 ? aspect : 1);
    };

    const seedAmbientSmoke = (timeSec: number, strength: number, flowForce: number) => {
      const aspect = canvas.width / Math.max(1, canvas.height);
      gl.disable(gl.BLEND);

      let u = use("ambientSeed");
      gl.uniform1i(u.uTarget, dye.read.attach(0));
      gl.uniform1f(u.aspectRatio, aspect);
      gl.uniform1f(u.uTime, timeSec);
      gl.uniform1f(u.uStrength, strength);
      gl.uniform1f(u.uLowQuality, isMobile ? 1.0 : 0.0);
      blit(dye.write);
      dye.swap();

      if (flowForce > 0) {
        u = use("ambientFlow");
        gl.uniform1i(u.uVelocity, velocity.read.attach(0));
        gl.uniform1f(u.aspectRatio, aspect);
        gl.uniform1f(u.uTime, timeSec);
        gl.uniform1f(u.uForce, flowForce);
        blit(velocity.write);
        velocity.swap();
      }
    };

    const splat = (
      ax: number,
      ay: number,
      bx: number,
      by: number,
      vx: number,
      vy: number,
      amount: number,
      radius: number
    ) => {
      const u = use("splat");
      gl.uniform1i(u.uTarget, velocity.read.attach(0));
      gl.uniform1f(u.aspectRatio, canvas.width / Math.max(1, canvas.height));
      gl.uniform2f(u.pointA, ax, ay);
      gl.uniform2f(u.pointB, bx, by);
      gl.uniform3f(u.color, vx, vy, 0);
      gl.uniform1f(u.radius, radius * 1.35);
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(u.uTarget, dye.read.attach(0));
      gl.uniform3f(u.color, amount, amount, amount);
      gl.uniform1f(u.radius, radius);
      blit(dye.write);
      dye.swap();
    };

    const burst = (x: number, y: number, scale = 1) => {
      const seed = Math.random() * Math.PI * 2;
      const aspect = canvas.width / Math.max(1, canvas.height);
      let u = use("burst");
      gl.uniform1i(u.uTarget, velocity.read.attach(0));
      gl.uniform1f(u.aspectRatio, aspect);
      gl.uniform2f(u.point, x, y);
      gl.uniform1f(u.radius, radiusFor(3.8 * scale));
      gl.uniform1f(u.strength, 1400 * scale);
      gl.uniform1f(u.seed, seed);
      blit(velocity.write);
      velocity.swap();

      const amtA = 0.65 * scale;
      const amtB = 0.35 * scale;
      u = use("crown");
      gl.uniform1i(u.uTarget, dye.read.attach(0));
      gl.uniform1f(u.aspectRatio, aspect);
      gl.uniform2f(u.point, x, y);
      gl.uniform1f(u.radius, radiusFor(1.9 * scale));
      gl.uniform3f(u.colorA, amtA, amtA, amtA);
      gl.uniform3f(u.colorB, amtB, amtB, amtB);
      gl.uniform1f(u.seed, seed);
      blit(dye.write);
      dye.swap();
    };

    const stepSim = (dt: number) => {
      gl.disable(gl.BLEND);

      let u = use("curl");
      gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY);
      gl.uniform1i(u.uVelocity, velocity.read.attach(0));
      blit(curl);

      u = use("vorticity");
      gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY);
      gl.uniform1i(u.uVelocity, velocity.read.attach(0));
      gl.uniform1i(u.uCurl, curl.attach(1));
      gl.uniform1f(u.curl, 5.2);
      gl.uniform1f(u.dt, dt);
      blit(velocity.write);
      velocity.swap();

      u = use("divergence");
      gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY);
      gl.uniform1i(u.uVelocity, velocity.read.attach(0));
      blit(divergence);

      u = use("clear");
      gl.uniform1i(u.uTexture, pressure.read.attach(0));
      gl.uniform1f(u.value, 0.1);
      blit(pressure.write);
      pressure.swap();

      u = use("pressure");
      gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY);
      gl.uniform1i(u.uDivergence, divergence.attach(0));
      for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
        gl.uniform1i(u.uPressure, pressure.read.attach(1));
        blit(pressure.write);
        pressure.swap();
      }

      u = use("gradient");
      gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY);
      gl.uniform1i(u.uPressure, pressure.read.attach(0));
      gl.uniform1i(u.uVelocity, velocity.read.attach(1));
      blit(velocity.write);
      velocity.swap();

      u = use("advection");
      gl.uniform2f(u.texelSize, velocity.texelX, velocity.texelY);
      gl.uniform1i(u.uVelocity, velocity.read.attach(0));
      gl.uniform1i(u.uSource, velocity.read.attach(0));
      gl.uniform1f(u.dt, dt);
      gl.uniform1f(u.dissipation, 1.45);
      blit(velocity.write);
      velocity.swap();

      gl.uniform1i(u.uVelocity, velocity.read.attach(0));
      gl.uniform1i(u.uSource, dye.read.attach(1));
      gl.uniform1f(u.dissipation, 0.55);
      blit(dye.write);
      dye.swap();
    };

    // Pre-warm fluid with rich NCS billowing smoke right on frame 0
    seedAmbientSmoke(0, 1.0, 2.2);
    for (let i = 0; i < (isMobile ? 5 : 12); i++) {
      stepSim(1 / 60);
    }

    interface PointerEntry {
      x: number;
      y: number;
      px: number;
      py: number;
      ready: boolean;
      moved: boolean;
    }

    const pointers = new Map<string, PointerEntry>();
    const pendingBursts: { x: number; y: number; scale: number }[] = [];
    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const flushPointer = (pointer: PointerEntry, dt: number) => {
      const aspect = canvas.width / Math.max(1, canvas.height);
      const len = Math.hypot((pointer.x - pointer.px) * aspect, pointer.y - pointer.py);
      if (len > 0.35) {
        pointer.px = pointer.x;
        pointer.py = pointer.y;
        return;
      }
      let dx = pointer.x - pointer.px;
      let dy = pointer.y - pointer.py;
      if (aspect < 1) dx *= aspect;
      else dy /= aspect;
      const radius = radiusFor(1.25);
      const spread = 1 + len / (1.77 * Math.sqrt(radius));
      const push = 7800 / Math.sqrt(spread);
      const amount = (0.095 * Math.min(dt * 60, 1)) / Math.sqrt(spread);
      splat(pointer.px, pointer.py, pointer.x, pointer.y, dx * push, dy * push, amount, radius);
      pointer.px = pointer.x;
      pointer.py = pointer.y;
    };

    const track = (id: string, clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      const x = (clientX - rect.left) / w;
      const y = 1 - (clientY - rect.top) / h;
      let p = pointers.get(id);
      if (!p) {
        p = { x, y, px: x, py: y, ready: true, moved: false };
        pointers.set(id, p);
        return;
      }
      if (!p.ready) {
        p.x = p.px = x;
        p.y = p.py = y;
        p.ready = true;
        return;
      }
      p.x = x;
      p.y = y;
      p.moved = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") track(`p${e.pointerId}`, e.clientX, e.clientY);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        const rect = canvas.getBoundingClientRect();
        pendingBursts.push({
          x: (e.clientX - rect.left) / Math.max(1, rect.width),
          y: 1 - (e.clientY - rect.top) / Math.max(1, rect.height),
          scale: 0.95,
        });
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      Array.from(e.changedTouches).forEach((touch) => {
        pointers.delete(`t${touch.identifier}`);
        track(`t${touch.identifier}`, touch.clientX, touch.clientY);
        pendingBursts.push({
          x: (touch.clientX - rect.left) / Math.max(1, rect.width),
          y: 1 - (touch.clientY - rect.top) / Math.max(1, rect.height),
          scale: 0.72,
        });
      });
    };
    const onTouchMove = (e: TouchEvent) => {
      Array.from(e.changedTouches).forEach((touch) => {
        track(`t${touch.identifier}`, touch.clientX, touch.clientY);
      });
    };
    const onTouchEnd = (e: TouchEvent) => {
      Array.from(e.changedTouches).forEach((touch) => {
        pointers.delete(`t${touch.identifier}`);
      });
    };
    const onLeave = () => {
      pointers.forEach((p) => {
        p.ready = false;
      });
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let last = performance.now();
    const t0 = last;
    let lastBurstNonce = stateRef.current.burstNonce;
    let lastDarkTheme: boolean | null = null;
    let frameIndex = 0;
    let disposed = false;

    const frame = (now: number) => {
      if (disposed) return;
      if (document.hidden) {
        last = now;
        raf = requestAnimationFrame(frame);
        return;
      }

      const dt = clamp((now - last) / 1000, 0.001, 1 / 30);
      last = now;
      const elapsed = reduced ? 0 : (now - t0) * 0.001;
      frameIndex++;

      const s = stateRef.current;

      // Sync root HTML/body background with live polarity so mobile elastic overscroll NEVER flashes white/black!
      const isDark = s.invert >= 0.5;
      if (isDark !== lastDarkTheme) {
        lastDarkTheme = isDark;
        const bg = isDark ? "#090909" : "#F6F6F6";
        document.documentElement.style.backgroundColor = bg;
        document.body.style.backgroundColor = bg;
      }

      if (!reduced && (!isMobile || frameIndex % 3 === 0)) {
        seedAmbientSmoke(elapsed, isMobile ? 0.075 : 0.032, isMobile ? 0.35 : 0.22);
      }

      pointers.forEach((p) => {
        if (!p.moved) return;
        p.moved = false;
        flushPointer(p, dt);
      });

      if (s.burstNonce !== lastBurstNonce) {
        lastBurstNonce = s.burstNonce;
        pendingBursts.push({ x: 0.5, y: 0.5, scale: 1.65 });
      }

      while (pendingBursts.length) {
        const b = pendingBursts.shift()!;
        burst(b.x, b.y, b.scale);
      }

      if (!reduced) {
        stepSim(dt);
      }

      gl.disable(gl.BLEND);
      const u = use("display");
      gl.uniform2f(u.texelSize, 1 / gl.drawingBufferWidth, 1 / gl.drawingBufferHeight);
      gl.uniform2f(u.uResolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.uniform1f(u.uTime, elapsed);
      gl.uniform1f(u.uInvert, s.invert);
      gl.uniform1f(u.uShockwave, s.shockwave);
      gl.uniform1f(u.uLowQuality, isMobile ? 1.0 : 0.0);
      gl.uniform1i(u.uTexture, dye.read.attach(0));
      gl.uniform1i(u.uVelocity, velocity.read.attach(1));
      blit(null);

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      targets.forEach((target) => {
        gl.deleteFramebuffer(target.fbo);
        gl.deleteTexture(target.texture);
      });
      targets.clear();
      Object.values(programs).forEach((item) => gl.deleteProgram(item.program));
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
    };
  }, [stateRef]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full bg-[#F6F6F6]"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full"
    />
  );
}
