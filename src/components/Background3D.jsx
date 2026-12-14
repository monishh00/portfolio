import { Component, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function AbstractCore({ pointerRef }) {
  const groupRef = useRef(null);
  const wireRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    const targetX = (pointerRef.current?.y || 0) * 0.35;
    const targetY = (pointerRef.current?.x || 0) * 0.45;

    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.y += (targetY + t * 0.14 - groupRef.current.rotation.y) * 0.04;

    if (wireRef.current) {
      wireRef.current.rotation.z -= delta * 0.12;
      wireRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#9B5CFF"
            emissive="#4C1D95"
            emissiveIntensity={0.65}
            roughness={0.2}
            metalness={0.85}
            distort={0.28}
            speed={2}
          />
        </mesh>

        <mesh ref={wireRef} scale={1.82}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#C084FC" wireframe transparent opacity={0.22} />
        </mesh>

        <mesh rotation={[Math.PI / 2.4, 0.3, 0]} scale={2.15}>
          <torusGeometry args={[1, 0.012, 16, 100]} />
          <meshBasicMaterial color="#C084FC" transparent opacity={0.45} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Background3D({ reducedMotion, pointerRef }) {
  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50"
      >
        <div className="h-72 w-72 rounded-full bg-[#9B5CFF]/25 blur-[90px]" />
      </div>
    );
  }

  return (
    <WebGLErrorBoundary
      fallback={
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-50"
        >
          <div className="h-72 w-72 rounded-full bg-[#9B5CFF]/25 blur-[90px]" />
        </div>
      }
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[4, 4, 4]} intensity={2.4} color="#C084FC" />
          <pointLight position={[-4, -3, 2]} intensity={1.6} color="#9B5CFF" />
          <Suspense fallback={null}>
            <AbstractCore pointerRef={pointerRef} />
            <Sparkles count={45} scale={6} size={1.8} speed={0.3} opacity={0.45} color="#C084FC" />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
