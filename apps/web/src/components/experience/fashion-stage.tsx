"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, Sparkles, Stars } from "@react-three/drei";
import { Shape, type Group, type Mesh } from "three";

function HoodieSilhouette() {
  const body = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-0.78, -1.05);
    shape.lineTo(-0.92, 0.52);
    shape.quadraticCurveTo(-0.9, 0.78, -0.58, 0.86);
    shape.lineTo(-0.3, 1.05);
    shape.quadraticCurveTo(0, 0.78, 0.3, 1.05);
    shape.lineTo(0.58, 0.86);
    shape.quadraticCurveTo(0.9, 0.78, 0.92, 0.52);
    shape.lineTo(0.78, -1.05);
    shape.quadraticCurveTo(0, -1.16, -0.78, -1.05);
    shape.closePath();
    return shape;
  }, []);

  const sleeve = useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-0.18, 0.42);
    shape.lineTo(-0.7, 0.62);
    shape.lineTo(-1.05, -0.2);
    shape.lineTo(-0.72, -0.4);
    shape.lineTo(-0.4, 0.05);
    shape.closePath();
    return shape;
  }, []);

  const bodyRef = useRef<Mesh>(null);
  useFrame((state) => {
    if (bodyRef.current) bodyRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.18;
  });

  return (
    <group ref={bodyRef}>
      <mesh position={[0, 0, 0.02]}>
        <extrudeGeometry args={[body, { depth: 0.2, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.055, bevelThickness: 0.055 }]} />
        <meshPhysicalMaterial color="#54218A" metalness={0.18} roughness={0.52} clearcoat={0.72} clearcoatRoughness={0.32} />
      </mesh>
      <mesh position={[0, 0, -0.06]}>
        <sphereGeometry args={[0.48, 32, 24]} />
        <meshPhysicalMaterial color="#32104F" roughness={0.7} />
        <mesh scale={[1, 0.82, 0.5]} position={[0, 0.78, 0.05]}>
          <sphereGeometry args={[0.48, 32, 24]} />
          <meshPhysicalMaterial color="#32104F" roughness={0.72} />
        </mesh>
      </mesh>
      <mesh position={[-0.88, 0.18, 0]} rotation={[0, 0, 0.12]}>
        <extrudeGeometry args={[sleeve, { depth: 0.18, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.035, bevelThickness: 0.035 }]} />
        <meshPhysicalMaterial color="#6425A8" roughness={0.56} clearcoat={0.5} />
      </mesh>
      <mesh position={[0.88, 0.18, 0]} rotation={[0, 0, Math.PI - 0.12]} scale={[-1, 1, 1]}>
        <extrudeGeometry args={[sleeve, { depth: 0.18, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.035, bevelThickness: 0.035 }]} />
        <meshPhysicalMaterial color="#6425A8" roughness={0.56} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, -0.04, 0.245]}>
        <torusGeometry args={[0.22, 0.025, 12, 48]} />
        <meshStandardMaterial color="#D96B27" metalness={0.65} roughness={0.28} emissive="#D96B27" emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Stage() {
  const rings = useRef<Group>(null);
  useFrame((_, delta) => { if (rings.current) rings.current.rotation.y += delta * 0.08; });
  return (
    <>
      <color attach="background" args={["#100819"]} />
      <fog attach="fog" args={["#100819", 8, 19]} />
      <ambientLight intensity={0.72} />
      <spotLight position={[3, 7, 5]} angle={0.48} penumbra={0.8} intensity={95} color="#F7F2EE" castShadow />
      <pointLight position={[-4, 1, 1]} intensity={34} color="#6425A8" />
      <pointLight position={[4, 2, -3]} intensity={24} color="#D96B27" />
      <Stars radius={65} depth={36} count={900} factor={2.4} saturation={0.3} fade speed={0.25} />
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.24}>
        <HoodieSilhouette />
      </Float>
      <group ref={rings} position={[0, -0.12, -0.35]}>
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[1.72, 0.012, 12, 160]} />
          <meshStandardMaterial color="#D96B27" emissive="#D96B27" emissiveIntensity={1.5} metalness={0.65} roughness={0.25} />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0.2, 1.1]}>
          <torusGeometry args={[1.92, 0.007, 8, 160]} />
          <meshBasicMaterial color="#B99AE8" transparent opacity={0.58} />
        </mesh>
      </group>
      <mesh position={[0, -1.65, 0]} receiveShadow>
        <cylinderGeometry args={[1.65, 1.9, 0.32, 96]} />
        <meshStandardMaterial color="#241132" metalness={0.72} roughness={0.34} />
      </mesh>
      <mesh position={[0, -1.84, 0]}>
        <cylinderGeometry args={[1.9, 2.05, 0.08, 96]} />
        <meshStandardMaterial color="#6425A8" metalness={0.6} roughness={0.4} emissive="#32104F" emissiveIntensity={0.4} />
      </mesh>
      <ContactShadows position={[0, -1.9, 0]} opacity={0.48} scale={7} blur={2.8} far={4} color="#32104F" />
      <Sparkles count={48} scale={[5, 4, 4]} size={2.2} speed={0.25} color="#B99AE8" />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.22} minPolarAngle={Math.PI / 2.7} maxPolarAngle={Math.PI / 1.8} />
    </>
  );
}

export default function FashionStage() {
  return (
    <div className="fashion-stage h-full w-full" aria-label="Interactive 3D VYQOUR fashion sculpture">
      <Canvas camera={{ position: [0, 0.2, 6.2], fov: 40 }} dpr={[1, 1.35]} gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}>
        <Suspense fallback={null}><Stage /></Suspense>
      </Canvas>
    </div>
  );
}
