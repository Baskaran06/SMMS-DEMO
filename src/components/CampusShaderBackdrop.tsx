import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useMotion } from '../context/MotionContext';

const VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform float uScroll;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorDeep;
uniform float uIntensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 st = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  vec2 pointer = uMouse * 0.35;

  // Domain-warped organic aurora ribbons (max 3 trigonometric octaves for 60/120fps mobile efficiency)
  float t = uTime * 0.22 + uScroll * 1.4;
  vec2 p = st - pointer * 0.4;

  float w1 = sin(p.x * 2.1 + t) * cos(p.y * 1.8 - t * 0.7);
  float w2 = sin((p.x + p.y) * 2.7 - t * 0.65 + w1 * 1.15);
  float w3 = cos((p.x - p.y * 1.2) * 3.1 + t * 0.45 + w2 * 0.8);

  float ribbon = smoothstep(-0.35, 0.85, (w1 * 0.45 + w2 * 0.38 + w3 * 0.25));
  float goldVeil = smoothstep(0.55, 0.96, w2 * 0.5 + 0.5) * smoothstep(-0.4, 0.7, st.x + 0.3);

  // Subtle interactive ripple around damped pointer
  float dist = length(st - pointer);
  float glow = exp(-dist * 2.6) * 0.28;

  vec3 col = mix(uColorDeep, uColorA, ribbon * 0.85);
  col = mix(col, uColorB, (goldVeil * 0.24 + glow * 0.55) * uIntensity);

  // Film grain prevents banding on dark institutional gradients
  float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.024;
  col += grain;

  gl_FragColor = vec4(col, 1.0);
}
`;

interface CampusShaderBackdropProps {
  scrollProgressRef?: { current: number };
  className?: string;
}

export function CampusShaderBackdrop({
  scrollProgressRef,
  className = '',
}: CampusShaderBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { paused } = useMotion();
  const pausedRef = useRef(paused);

  pausedRef.current = paused;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          (container.clientWidth || 1) * dpr,
          (container.clientHeight || 1) * dpr,
        ),
      },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: scrollProgressRef?.current ?? 0 },
      uColorDeep: { value: new THREE.Color('#061A3D') },
      uColorA: { value: new THREE.Color('#0C357A') },
      uColorB: { value: new THREE.Color('#E5A11A') },
      uIntensity: { value: 1.0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w * dpr, h * dpr);
    };
    window.addEventListener('resize', onResize);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current) {
        uniforms.uTime.value += delta;
        uniforms.uMouse.value.lerp(targetMouse, 0.08);
      }
      const targetScroll = scrollProgressRef?.current ?? 0;
      uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * 0.1;

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer?.domElement.removeEventListener('webglcontextlost', onContextLost);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 bg-gradient-to-br from-[#061A3D] via-[#0C357A] to-[#082556] ${className}`}
    />
  );
}
