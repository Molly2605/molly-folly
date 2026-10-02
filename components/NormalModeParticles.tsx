'use client';

import { useEffect, useRef } from 'react';
import { Camera, Geometry, Mesh, Program, Renderer } from 'ogl';
import { useArgentinaMode } from './ArgentinaModeProvider';
import styles from './NormalModeParticles.module.css';

const vertexShader = /* glsl */ `
  attribute vec3 position;
  attribute vec4 random;
  attribute vec3 color;

  uniform mat4 modelMatrix;
  uniform mat4 viewMatrix;
  uniform mat4 projectionMatrix;
  uniform float uTime;
  uniform float uSpread;
  uniform float uBaseSize;

  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vRandom = random;
    vColor = color;

    vec3 pos = position * uSpread;
    pos.z *= 8.0;

    vec4 modelPosition = modelMatrix * vec4(pos, 1.0);
    modelPosition.x += sin(uTime * random.z + 6.28 * random.w) * 0.45;
    modelPosition.y += sin(uTime * random.y + 6.28 * random.x) * 0.45;
    modelPosition.z += sin(uTime * random.w + 6.28 * random.y) * 0.35;

    vec4 viewPosition = viewMatrix * modelPosition;
    gl_PointSize = uBaseSize / length(viewPosition.xyz);
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  varying vec4 vRandom;
  varying vec3 vColor;

  void main() {
    vec2 centeredPoint = gl_PointCoord - vec2(0.5);
    float distanceFromCenter = length(centeredPoint);
    if (distanceFromCenter > 0.5) discard;

    gl_FragColor = vec4(vColor, 1.0);
  }
`;

const palette = ['#FFFFFF'];

function hexToRgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

export default function NormalModeParticles() {
  const { isArgentinaMode } = useArgentinaMode();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || isArgentinaMode) return;

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: false,
        dpr: Math.min(window.devicePixelRatio || 1, 1.5),
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas);

    const camera = new Camera(gl, { fov: 15 });
    camera.position.set(0, 0, 28);

    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (!clientWidth || !clientHeight) return;
      renderer.setSize(clientWidth, clientHeight);
      camera.perspective({ aspect: clientWidth / clientHeight });
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const count = 300;
    const positions = new Float32Array(count * 3);
    const randoms = new Float32Array(count * 4);
    const colors = new Float32Array(count * 3);

    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random());
      const depth = (Math.random() * 2 - 1) * 0.8;
      positions.set([Math.cos(angle) * radius, Math.sin(angle) * radius, depth], index * 3);
      randoms.set(Array.from({ length: 4 }, () => Math.random()), index * 4);
      colors.set(hexToRgb(palette[Math.floor(Math.random() * palette.length)]), index * 3);
    }

    const geometry = new Geometry(gl, {
      position: { size: 3, data: positions },
      random: { size: 4, data: randoms },
      color: { size: 3, data: colors },
    });

    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uSpread: { value: 10 },
        uBaseSize: { value: 100 },
      },
      transparent: true,
      depthTest: false,
    });

    const particles = new Mesh(gl, { mode: gl.POINTS, geometry, program });
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let frameId = 0;
    let previousTime = performance.now();
    let elapsed = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = (time: number) => {
      const delta = Math.min(time - previousTime, 40);
      previousTime = time;
      elapsed += delta * 0.1;
      program.uniforms.uTime.value = elapsed * 0.001;
      particles.position.x += (-pointer.x - particles.position.x) * 0.03;
      particles.position.y += (-pointer.y - particles.position.y) * 0.03;
      particles.rotation.z += delta * 0.000012;
      renderer.render({ scene: particles, camera });

      if (!prefersReducedMotion) frameId = window.requestAnimationFrame(render);
    };

    frameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
      geometry.remove();
      program.remove();
      if (container.contains(gl.canvas)) container.removeChild(gl.canvas);
    };
  }, [isArgentinaMode]);

  if (isArgentinaMode) return null;

  return <div ref={containerRef} className={styles.background} aria-hidden="true" />;
}