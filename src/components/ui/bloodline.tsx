"use client";

/**
 * Bloodline — animated project-red silk ribbons for hero backgrounds.
 * Uses SVG + CSS (reliable). Optional WebGL silk when the context compiles.
 */

import { useEffect, useId, useRef, useState } from "react";

export type BloodlineProps = {
  className?: string;
  canvasClassName?: string;
};

const PRIMARY = "#9c363e";

function BloodlineSvg({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const glow = `bl-glow-${uid}`;
  const fadeL = `bl-fade-l-${uid}`;
  const fadeR = `bl-fade-r-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <defs>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <linearGradient id={fadeL} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PRIMARY} stopOpacity="1" />
          <stop offset="40%" stopColor={PRIMARY} stopOpacity="0.85" />
          <stop offset="72%" stopColor={PRIMARY} stopOpacity="0.35" />
          <stop offset="100%" stopColor={PRIMARY} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={fadeR} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={PRIMARY} stopOpacity="0" />
          <stop offset="22%" stopColor={PRIMARY} stopOpacity="0.35" />
          <stop offset="55%" stopColor={PRIMARY} stopOpacity="1" />
          <stop offset="85%" stopColor={PRIMARY} stopOpacity="0.9" />
          <stop offset="100%" stopColor={PRIMARY} stopOpacity="0.25" />
        </linearGradient>
      </defs>

      {/* Soft ambient pockets */}
      <ellipse
        cx="80"
        cy="220"
        rx="320"
        ry="260"
        fill={PRIMARY}
        opacity="0.42"
        filter={`url(#${glow})`}
      >
        <animate
          attributeName="opacity"
          values="0.32;0.5;0.32"
          dur="8s"
          repeatCount="indefinite"
        />
      </ellipse>
      <ellipse
        cx="1080"
        cy="560"
        rx="300"
        ry="220"
        fill={PRIMARY}
        opacity="0.34"
        filter={`url(#${glow})`}
      >
        <animate
          attributeName="opacity"
          values="0.24;0.4;0.24"
          dur="9s"
          repeatCount="indefinite"
        />
      </ellipse>

      {/* Left bloodline fold */}
      <path
        d="M-40 40 C120 160 160 280 190 420 C215 540 200 660 160 820"
        fill="none"
        stroke={`url(#${fadeL})`}
        strokeWidth="110"
        opacity="0.55"
        filter={`url(#${glow})`}
      />
      <path
        d="M-20 90 C130 190 170 310 200 450 C222 560 210 680 180 820"
        fill="none"
        stroke={`url(#${fadeL})`}
        strokeWidth="28"
        opacity="0.75"
        filter={`url(#${glow})`}
      >
        <animate
          attributeName="d"
          values="
            M-20 90 C130 190 170 310 200 450 C222 560 210 680 180 820;
            M-20 70 C140 200 180 300 210 440 C230 550 215 670 170 820;
            M-20 90 C130 190 170 310 200 450 C222 560 210 680 180 820
          "
          dur="12s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M-20 90 C130 190 170 310 200 450 C222 560 210 680 180 820"
        fill="none"
        stroke={`url(#${fadeL})`}
        strokeWidth="3.2"
        opacity="1"
      />

      {/* Right dual ribbons */}
      <path
        d="M420 560 C560 500 720 470 900 520 C1020 555 1120 620 1240 700"
        fill="none"
        stroke={`url(#${fadeR})`}
        strokeWidth="36"
        opacity="0.55"
        filter={`url(#${glow})`}
      />
      <path
        d="M420 560 C560 500 720 470 900 520 C1020 555 1120 620 1240 700"
        fill="none"
        stroke={`url(#${fadeR})`}
        strokeWidth="3.2"
        opacity="1"
      >
        <animate
          attributeName="d"
          values="
            M420 560 C560 500 720 470 900 520 C1020 555 1120 620 1240 700;
            M400 575 C550 510 710 455 890 505 C1020 545 1130 610 1240 690;
            M420 560 C560 500 720 470 900 520 C1020 555 1120 620 1240 700
          "
          dur="14s"
          repeatCount="indefinite"
        />
      </path>
      <path
        d="M460 600 C590 545 740 520 910 565 C1030 595 1130 655 1240 735"
        fill="none"
        stroke={`url(#${fadeR})`}
        strokeWidth="18"
        opacity="0.4"
        filter={`url(#${glow})`}
      />
      <path
        d="M460 600 C590 545 740 520 910 565 C1030 595 1130 655 1240 735"
        fill="none"
        stroke={`url(#${fadeR})`}
        strokeWidth="2.2"
        opacity="0.9"
      />
    </svg>
  );
}

/** Best-effort WebGL silk — skipped silently if shaders fail. */
function tryMountWebgl(
  canvas: HTMLCanvasElement,
  wrap: HTMLElement,
): (() => void) | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!gl) return null;

  const vsSource = `
    attribute vec2 position;
    void main() { gl_Position = vec4(position, 0.0, 1.0); }
  `;
  const fsSource = `
    precision mediump float;
    uniform vec2 uRes;
    uniform float uTime;
    void main() {
      vec2 uv = gl_FragCoord.xy / uRes;
      float t = uTime * 0.5;
      float a = sin((uv.x + uv.y) * 6.0 - t) * 0.5 + 0.5;
      float b = sin((uv.x * 1.4 - uv.y) * 4.0 + t * 1.3) * 0.5 + 0.5;
      float m = pow(a * b, 1.4);
      vec3 c = vec3(0.612, 0.212, 0.243) * (0.15 + m * 1.8);
      gl_FragColor = vec4(c, m * 0.55);
    }
  `;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };

  const vs = compile(gl.VERTEX_SHADER, vsSource);
  const fs = compile(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const loc = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");
  const started = performance.now();
  let raf = 0;

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const { width, height } = wrap.getBoundingClientRect();
    const w = Math.max(2, Math.floor(width * dpr));
    const h = Math.max(2, Math.floor(height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const draw = () => {
    resize();
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, (performance.now() - started) / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(draw);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();
  raf = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    gl.deleteBuffer(buf);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
}

export function Bloodline({ className, canvasClassName }: BloodlineProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglOk, setWebglOk] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const cleanup = tryMountWebgl(canvas, wrap);
    if (cleanup) {
      setWebglOk(true);
      return cleanup;
    }
    setWebglOk(false);
  }, []);

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      aria-hidden="true"
    >
      {/* Always-visible silk ribbons (project red) */}
      <BloodlineSvg />

      {/* Optional WebGL veil on top when available */}
      <canvas
        ref={canvasRef}
        className={canvasClassName}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          display: webglOk ? "block" : "none",
          opacity: 0.45,
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}

export default Bloodline;
