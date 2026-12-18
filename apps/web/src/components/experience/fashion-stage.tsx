"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  Sparkles,
  Stars,
} from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { Shape, type Group } from "three";

function makeHoodieBody() {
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
}

function makeSleeve() {
  const shape = new Shape();
  shape.moveTo(-0.18, 0.42);
  shape.lineTo(-0.7, 0.62);
  shape.lineTo(-1.05, -0.2);
  shape.lineTo(-0.72, -0.4);
  shape.lineTo(-0.4, 0.05);
  shape.closePath();
  return shape;
}

function makePocket() {
  const shape = new Shape();
  shape.moveTo(-0.48, 0.2);
  shape.lineTo(0.48, 0.2);
  shape.lineTo(0.4, -0.28);
  shape.quadraticCurveTo(0, -0.48, -0.4, -0.28);
  shape.closePath();
  return shape;
}

function HoodieModel() {
  const model = useRef<Group>(null);
  const body = useMemo(makeHoodieBody, []);
  const sleeve = useMemo(makeSleeve, []);
  const pocket = useMemo(makePocket, []);

  useFrame((state) => {
    if (model.current) {
      model.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.17;
      model.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.025;
    }
  });

  return (
    <group ref={model}>
      <mesh position={[0, 0, 0.02]} castShadow receiveShadow>
        <extrudeGeometry args={[body, { depth: 0.34, bevelEnabled: true, bevelSegments: 5, steps: 1, bevelSize: 0.065, bevelThickness: 0.06 }]} />
        <meshPhysicalMaterial color="#54218A" metalness={0.035} roughness={0.76} clearcoat={0.16} clearcoatRoughness={0.7} sheen={0.55} sheenRoughness={0.82} />
      </mesh>
      <mesh position={[-0.88, 0.18, -0.01]} rotation={[0, 0, 0.12]} castShadow receiveShadow>
        <extrudeGeometry args={[sleeve, { depth: 0.3, bevelEnabled: true, bevelSegments: 4, bevelSize: 0.045, bevelThickness: 0.04 }]} />
        <meshPhysicalMaterial color="#6425A8" roughness={0.74} sheen={0.5} />
      </mesh>
      <mesh position={[0.88, 0.18, -0.01]} rotation={[0, 0, Math.PI - 0.12]} scale={[-1, 1, 1]} castShadow receiveShadow>
        <extrudeGeometry args={[sleeve, { depth: 0.3, bevelEnabled: true, bevelSegments: 4, bevelSize: 0.045, bevelThickness: 0.04 }]} />
        <meshPhysicalMaterial color="#6425A8" roughness={0.74} sheen={0.5} />
      </mesh>
      <mesh position={[0, 0.83, -0.16]} scale={[0.76, 0.82, 0.5]} castShadow>
        <sphereGeometry args={[0.52, 40, 32]} />
        <meshPhysicalMaterial color="#32104F" roughness={0.82} side={2} />
      </mesh>
      <mesh position={[0, 0.76, 0.22]} rotation={[Math.PI / 2.15, 0, 0]} scale={[0.72, 1, 0.78]}>
        <torusGeometry args={[0.34, 0.055, 16, 64]} />
        <meshStandardMaterial color="#32104F" roughness={0.82} />
      </mesh>
      <mesh position={[-0.16, 0.48, 0.245]} rotation={[0.1, 0, -0.06]}>
        <cylinderGeometry args={[0.012, 0.012, 0.56, 10]} />
        <meshStandardMaterial color="#F7F2EE" roughness={0.65} />
      </mesh>
      <mesh position={[0.16, 0.48, 0.245]} rotation={[0.1, 0, 0.06]}>
        <cylinderGeometry args={[0.012, 0.012, 0.56, 10]} />
        <meshStandardMaterial color="#F7F2EE" roughness={0.65} />
      </mesh>
      <mesh position={[-0.16, 0.19, 0.245]}>
        <sphereGeometry args={[0.035, 16, 12]} />
        <meshStandardMaterial color="#D96B27" metalness={0.45} roughness={0.35} />
      </mesh>
      <mesh position={[0.16, 0.19, 0.245]}>
        <sphereGeometry args={[0.035, 16, 12]} />
        <meshStandardMaterial color="#D96B27" metalness={0.45} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.38, 0.39]} castShadow>
        <extrudeGeometry args={[pocket, { depth: 0.035, bevelEnabled: true, bevelSegments: 3, bevelSize: 0.018, bevelThickness: 0.018 }]} />
        <meshPhysicalMaterial color="#482071" roughness={0.82} sheen={0.45} />
      </mesh>
      <mesh position={[0, -1.04, 0.2]}>
        <boxGeometry args={[1.48, 0.16, 0.38]} />
        <meshStandardMaterial color="#32104F" roughness={0.88} />
      </mesh>
      <mesh position={[-0.89, -0.16, 0.15]} rotation={[0, 0, -0.28]}>
        <cylinderGeometry args={[0.14, 0.14, 0.28, 32]} />
        <meshStandardMaterial color="#32104F" roughness={0.88} />
      </mesh>
      <mesh position={[0.89, -0.16, 0.15]} rotation={[0, 0, 0.28]}>
        <cylinderGeometry args={[0.14, 0.14, 0.28, 32]} />
        <meshStandardMaterial color="#32104F" roughness={0.88} />
      </mesh>
      <mesh position={[0, -0.04, 0.43]}>
        <torusGeometry args={[0.12, 0.018, 12, 48]} />
        <meshStandardMaterial color="#D96B27" metalness={0.55} roughness={0.32} emissive="#D96B27" emissiveIntensity={0.22} />
      </mesh>
    </group>
  );
}

function FashionStageScene() {
  const rings = useRef<Group>(null);

  useFrame((_, delta) => {
    if (rings.current) rings.current.rotation.y += delta * 0.055;
  });

  return (
    <>
      <color attach="background" args={["#100819"]} />
      <fog attach="fog" args={["#100819", 9, 23]} />
      <ambientLight intensity={0.38} />
      <hemisphereLight args={["#eadcff", "#12091c", 0.72]} />
      <directionalLight position={[-4, 6, 5]} intensity={2.4} color="#fff4e8" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <spotLight position={[2.5, 7, 5]} angle={0.48} penumbra={0.88} intensity={48} color="#f7f2ee" castShadow />
      <pointLight position={[-4, 1.1, 1.5]} intensity={10} color="#6425A8" />
      <pointLight position={[4, 2.2, -2]} intensity={8} color="#D96B27" />
      <Environment preset="studio" environmentIntensity={0.42} />
      <Stars radius={60} depth={36} count={650} factor={2.2} saturation={0.28} fade speed={0.18} />
      <Float speed={0.85} rotationIntensity={0.045} floatIntensity={0.16}>
        <HoodieModel />
      </Float>
      <group ref={rings} position={[0, -0.12, -0.42]}>
        <mesh rotation={[Math.PI / 2.2, 0.2, 0]}>
          <torusGeometry args={[1.82, 0.014, 12, 180]} />
          <meshStandardMaterial color="#D96B27" emissive="#D96B27" emissiveIntensity={1.1} metalness={0.65} roughness={0.28} />
        </mesh>
        <mesh rotation={[Math.PI / 2.2, 0.2, 1.1]}>
          <torusGeometry args={[2.06, 0.007, 8, 180]} />
          <meshBasicMaterial color="#B99AE8" transparent opacity={0.42} />
        </mesh>
      </group>
      <mesh position={[0, -1.72, 0]} receiveShadow>
        <cylinderGeometry args={[1.62, 1.86, 0.34, 96]} />
        <meshPhysicalMaterial color="#21132d" metalness={0.62} roughness={0.34} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, -1.91, 0]}>
        <cylinderGeometry args={[1.86, 2.02, 0.08, 96]} />
        <meshStandardMaterial color="#6425A8" metalness={0.48} roughness={0.4} emissive="#32104F" emissiveIntensity={0.42} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.97, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#12091a" metalness={0.28} roughness={0.42} />
      </mesh>
      <ContactShadows position={[0, -1.94, 0]} opacity={0.48} scale={7} blur={2.8} far={4} color="#160a22" />
      <Sparkles count={36} scale={[5, 4, 4]} size={1.7} speed={0.18} color="#B99AE8" />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.18}
        minPolarAngle={Math.PI / 2.65}
        maxPolarAngle={Math.PI / 1.85}
      />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.32} luminanceThreshold={0.64} luminanceSmoothing={0.86} />
        <Vignette eskil={false} offset={0.17} darkness={0.62} />
      </EffectComposer>
    </>
  );
}

function WebGLFallback() {
  return (
    <div className="experience-canvas-fallback" role="status">
      <span className="experience-canvas-fallback__eyebrow">VYQOUR / 3D EXPERIENCE</span>
      <strong>3D rendering is unavailable in this browser.</strong>
      <span>Enable hardware acceleration or open this page in a browser with WebGL support.</span>
    </div>
  );
}

export default function FashionStage() {
  return (
    <div className="fashion-stage" aria-label="Interactive three-dimensional VYQOUR fashion stage">
      <Canvas
        camera={{ position: [0, 0.15, 6.6], fov: 39 }}
        dpr={[1, 1.45]}
        shadows
        gl={{ antialias: true, alpha: false, powerPreference: "default" }}
        fallback={<WebGLFallback />}
      >
        <Suspense fallback={null}>
          <FashionStageScene />
        </Suspense>
      </Canvas>
    </div>
  );
}
