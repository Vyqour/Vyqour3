"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Float,
  OrbitControls,
  Stars,
} from "@react-three/drei";
import {
  Bloom,
  EffectComposer,
  Vignette,
} from "@react-three/postprocessing";
import type { Mesh } from "three";

function CoreObject() {
  const core = useRef<Mesh>(null);
  const shell = useRef<Mesh>(null);
  const orbit = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.22;
      core.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
    if (shell.current) {
      shell.current.rotation.y -= delta * 0.12;
      shell.current.rotation.z += delta * 0.08;
    }
    if (orbit.current) orbit.current.rotation.z += delta * 0.16;
  });

  return (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.42}>
      <group>
        <mesh ref={core}>
          <icosahedronGeometry args={[1.28, 2]} />
          <meshPhysicalMaterial
            color="#8d55c7"
            metalness={0.88}
            roughness={0.2}
            clearcoat={1}
            clearcoatRoughness={0.12}
            emissive="#32104f"
            emissiveIntensity={0.28}
          />
        </mesh>
        <mesh ref={shell} scale={1.075}>
          <icosahedronGeometry args={[1.28, 1]} />
          <meshBasicMaterial color="#d9b7ff" wireframe transparent opacity={0.2} />
        </mesh>
        <mesh ref={orbit} rotation={[Math.PI / 2.7, 0.25, 0]}>
          <torusGeometry args={[1.82, 0.012, 12, 180]} />
          <meshStandardMaterial
            color="#d96b27"
            emissive="#d96b27"
            emissiveIntensity={1.4}
            metalness={0.7}
            roughness={0.28}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.7, 0.25, Math.PI / 2.8]}>
          <torusGeometry args={[2.02, 0.006, 8, 180]} />
          <meshBasicMaterial color="#b99ae8" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#100819"]} />
      <fog attach="fog" args={["#100819", 8, 22]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 3]} intensity={2.1} color="#f7eaff" />
      <pointLight position={[-4, -1, -3]} intensity={28} color="#6425a8" />
      <pointLight position={[3, 2, -2]} intensity={18} color="#d96b27" />
      <Stars radius={80} depth={45} count={1800} factor={3} saturation={0.25} fade speed={0.35} />
      <CoreObject />
      <ContactShadows
        position={[0, -2.15, 0]}
        opacity={0.42}
        scale={8}
        blur={2.8}
        far={4}
        color="#32104f"
      />
      <OrbitControls
        enablePan={false}
        minDistance={4.5}
        maxDistance={9}
        autoRotate
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI / 3.5}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
      <EffectComposer>
        <Bloom intensity={0.75} luminanceThreshold={0.28} luminanceSmoothing={0.82} />
        <Vignette eskil={false} offset={0.16} darkness={0.72} />
      </EffectComposer>
    </>
  );
}

export default function ExperienceSceneCanvas() {
  return (
    <div className="experience-canvas h-full w-full" aria-label="Interactive three-dimensional VYQOUR scene">
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        dpr={[1, 1.35]}
        gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}
        fallback={<div className="experience-canvas-fallback">3D preview is unavailable on this device.</div>}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
