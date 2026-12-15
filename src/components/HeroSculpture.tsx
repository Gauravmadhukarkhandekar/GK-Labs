"use client";

import React, { Component, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ---------- Smooth 60fps 2D-Canvas 3D Torus Knot Fallback (Zero WebGL Needed) ---------- */
function Canvas2DTorusKnot() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("mousemove", onPointerMove);

    const p = 2;
    const q = 3;
    const tubularSegments = 160;
    const radialSegments = 14;
    const R = 1.05;
    const rTube = 0.34;

    const getPoint = (u: number, v: number) => {
      const cu = Math.cos(u);
      const su = Math.sin(u);
      const quOverP = (q / p) * u;
      const cs = Math.cos(quOverP);
      const ss = Math.sin(quOverP);

      const cx = (R + 0.5 * cs) * cu;
      const cy = (R + 0.5 * cs) * su;
      const cz = 0.5 * ss;

      // Approximate tangent
      const eps = 0.001;
      const u2 = u + eps;
      const q2 = (q / p) * u2;
      const tx = (R + 0.5 * Math.cos(q2)) * Math.cos(u2) - cx;
      const ty = (R + 0.5 * Math.cos(q2)) * Math.sin(u2) - cy;
      const tz = 0.5 * Math.sin(q2) - cz;
      const tLen = Math.hypot(tx, ty, tz) || 1;
      const T = [tx / tLen, ty / tLen, tz / tLen];

      const nLen = Math.hypot(cx, cy, cz) || 1;
      const N = [cx / nLen, cy / nLen, cz / nLen];
      const B = [
        T[1] * N[2] - T[2] * N[1],
        T[2] * N[0] - T[0] * N[2],
        T[0] * N[1] - T[1] * N[0],
      ];
      const bLen = Math.hypot(B[0], B[1], B[2]) || 1;
      const BN = [B[0] / bLen, B[1] / bLen, B[2] / bLen];

      const cv = Math.cos(v);
      const sv = Math.sin(v);
      return [
        cx + rTube * (cv * N[0] + sv * BN[0]),
        cy + rTube * (cv * N[1] + sv * BN[1]),
        cz + rTube * (cv * N[2] + sv * BN[2]),
      ];
    };

    const start = performance.now();
    const render = (now: number) => {
      const t = (now - start) * 0.00045;
      smoothX += (pointerX - smoothX) * 0.05;
      smoothY += (pointerY - smoothY) * 0.05;

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const scale = Math.min(w, h) * 0.255;
      const cx = w / 2;
      const cy = h / 2;

      const rotY = t + smoothX * 0.35;
      const rotX = Math.sin(t * 0.7) * 0.25 + smoothY * 0.3;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const project = (pt: number[]) => {
        const x1 = pt[0] * cosY - pt[2] * sinY;
        const z1 = pt[0] * sinY + pt[2] * cosY;
        const y2 = pt[1] * cosX - z1 * sinX;
        const z2 = pt[1] * sinX + z1 * cosX;
        const perspective = 4.6 / (4.6 - z2);
        return {
          x: cx + x1 * scale * perspective,
          y: cy + y2 * scale * perspective,
          z: z2,
        };
      };

      // Draw longitudinal gold wire strands
      for (let j = 0; j < radialSegments; j++) {
        const v = (j / radialSegments) * Math.PI * 2;
        ctx.beginPath();
        for (let i = 0; i <= tubularSegments; i++) {
          const u = (i / tubularSegments) * Math.PI * 2 * p;
          const pr = project(getPoint(u, v));
          if (i === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.strokeStyle = "rgba(214, 178, 114, 0.34)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // Draw radial gold rings
      for (let i = 0; i < tubularSegments; i += 2) {
        const u = (i / tubularSegments) * Math.PI * 2 * p;
        let avgZ = 0;
        const ring: { x: number; y: number; z: number }[] = [];
        for (let j = 0; j <= radialSegments; j++) {
          const v = (j / radialSegments) * Math.PI * 2;
          const pr = project(getPoint(u, v));
          ring.push(pr);
          avgZ += pr.z;
        }
        avgZ /= ring.length;
        const alpha = Math.max(0.1, Math.min(0.7, (avgZ + 1.8) / 3.2));
        ctx.beginPath();
        ring.forEach((pr, idx) => {
          if (idx === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        });
        ctx.strokeStyle = `rgba(228, 200, 139, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full" aria-hidden="true" />;
}

/* ---------- WebGL Three.js Woven Gold Sculpture ---------- */
function WovenGoldKnot() {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 240;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.05 + Math.random() * 1.15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.35 + Math.sin(t * 0.4) * 0.12,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.25,
        0.05
      );
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.04;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        <mesh scale={0.965}>
          <torusKnotGeometry args={[1.18, 0.36, 180, 28, 2, 3]} />
          <meshStandardMaterial
            color="#0B0907"
            roughness={0.85}
            metalness={0.25}
          />
        </mesh>

        <mesh>
          <torusKnotGeometry args={[1.18, 0.37, 220, 32, 2, 3]} />
          <meshStandardMaterial
            color="#D6B272"
            emissive="#6E5020"
            emissiveIntensity={0.28}
            roughness={0.32}
            metalness={0.85}
            wireframe
          />
        </mesh>

        <mesh scale={1.012}>
          <torusKnotGeometry args={[1.18, 0.37, 110, 14, 2, 3]} />
          <meshBasicMaterial
            color="#F1DFB6"
            transparent
            opacity={0.22}
            wireframe
          />
        </mesh>
      </group>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.022}
          color="#E4C88B"
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </>
  );
}

/* ---------- Error Boundary so WebGL context limits NEVER crash the app ---------- */
interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") ||
      testCanvas.getContext("webgl") ||
      testCanvas.getContext("experimental-webgl");
    if (!gl) return false;
    const loseExt = (gl as WebGLRenderingContext).getExtension(
      "WEBGL_lose_context"
    );
    loseExt?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function HeroSculpture() {
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setWebglReady(checkWebGLSupport());
  }, []);

  const showWebGL = webglReady === true && !contextLost;

  return (
    <div className="relative h-[380px] w-full sm:h-[480px] lg:h-[580px] xl:h-[640px]">
      <div
        className="pointer-events-none absolute inset-0 rounded-full bg-gold-radial blur-2xl"
        aria-hidden="true"
      />
      {showWebGL ? (
        <WebGLErrorBoundary fallback={<Canvas2DTorusKnot />}>
          <Canvas
            camera={{ position: [0, 0, 6.0], fov: 40 }}
            dpr={[1, 2]}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <ambientLight intensity={0.65} />
            <directionalLight
              position={[4, 5, 5]}
              intensity={2.2}
              color="#F7E3BA"
            />
            <directionalLight
              position={[-5, -3, -4]}
              intensity={1.1}
              color="#B88B44"
            />
            <pointLight position={[0, 2.5, 3]} intensity={1.4} color="#E4C88B" />
            <WovenGoldKnot />
          </Canvas>
        </WebGLErrorBoundary>
      ) : (
        <Canvas2DTorusKnot />
      )}
    </div>
  );
}
