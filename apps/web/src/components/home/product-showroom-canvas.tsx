"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Html,
  Image,
  OrbitControls,
  RoundedBox,
  Sparkles,
  Stars,
} from "@react-three/drei";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import type { Group } from "three";
import type { Product } from "@/types";

type ShowroomItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  category: string;
};

function ProductDisplay({ item, index, position }: {
  item: ShowroomItem;
  index: number;
  position: [number, number, number];
}) {
  const group = useRef<Group>(null);
  const tilt = (index - 1.5) * -0.055;

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = tilt + Math.sin(state.clock.elapsedTime * 0.32 + index) * 0.035;
    group.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.7 + index * 0.8) * 0.055;
  });

  const openProduct = () => {
    window.location.assign(`/product/${item.slug}`);
  };

  return (
    <Float speed={0.65 + index * 0.08} floatIntensity={0.12} rotationIntensity={0.025}>
      <group
        ref={group}
        position={position}
        onClick={openProduct}
        onPointerOver={() => { document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { document.body.style.cursor = "auto"; }}
      >
        <RoundedBox args={[1.82, 2.46, 0.16]} radius={0.075} smoothness={5} castShadow receiveShadow>
          <meshPhysicalMaterial color="#21142d" metalness={0.48} roughness={0.28} clearcoat={1} clearcoatRoughness={0.18} />
        </RoundedBox>
        <mesh position={[0, 0.02, 0.087]}>
          <planeGeometry args={[1.62, 2.18]} />
          <meshBasicMaterial color="#382348" />
        </mesh>
        {item.image ? (
          // eslint-disable-next-line jsx-a11y/alt-text
          <Image url={item.image} position={[0, 0.02, 0.096]} scale={[1.6, 2.16]} transparent />
        ) : (
          <mesh position={[0, 0.02, 0.1]}>
            <planeGeometry args={[1.6, 2.16]} />
            <meshStandardMaterial color="#6425A8" roughness={0.65} />
          </mesh>
        )}
        <mesh position={[0, -1.28, -0.04]} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.12, 0.55]} />
          <meshPhysicalMaterial color="#39234a" metalness={0.68} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.31, 0.015]}>
          <boxGeometry args={[0.44, 0.025, 0.025]} />
          <meshStandardMaterial color="#D96B27" emissive="#D96B27" emissiveIntensity={0.75} />
        </mesh>
        <Html position={[0, -1.62, 0.05]} center transform distanceFactor={5.4} occlude={false}>
          <a
            href={`/product/${item.slug}`}
            onClick={(event) => event.stopPropagation()}
            className="showroom-3d-label"
          >
            <span>{item.name}</span>
            <strong>₹{item.price.toLocaleString("en-IN")}</strong>
          </a>
        </Html>
      </group>
    </Float>
  );
}

function ShowroomScene({ items }: { items: ShowroomItem[] }) {
  const { viewport } = useThree();
  const isNarrow = viewport.width < 7;
  const positions = useMemo(() => {
    if (isNarrow) {
      return items.map((_, index) => [index % 2 === 0 ? -1.08 : 1.08, index < 2 ? 1.52 : -1.52, 0] as [number, number, number]);
    }
    const x = items.length === 1 ? [0] : items.map((_, index) => (index - (items.length - 1) / 2) * 2.35);
    return items.map((_, index) => [x[index], index % 2 === 0 ? 0.06 : -0.04, 0] as [number, number, number]);
  }, [items, isNarrow]);

  return (
    <>
      <color attach="background" args={["#100819"]} />
      <fog attach="fog" args={["#100819", 9, 24]} />
      <ambientLight intensity={0.42} />
      <hemisphereLight args={["#d9c7f2", "#140a1f", 0.8]} />
      <directionalLight position={[-4, 7, 6]} intensity={2.2} color="#fff4e8" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <spotLight position={[0, 7, 4]} angle={0.58} penumbra={0.9} intensity={42} color="#f7f2ee" castShadow />
      <pointLight position={[-5, 1, -2]} intensity={12} color="#6425a8" />
      <pointLight position={[5, 2, -1]} intensity={9} color="#d96b27" />
      <Environment preset="studio" environmentIntensity={0.48} />
      <Stars radius={55} depth={35} count={500} factor={2} saturation={0.3} fade speed={0.18} />
      <Sparkles count={38} scale={[11, 5, 5]} size={1.5} speed={0.18} color="#b99ae8" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, isNarrow ? -3.35 : -1.62, 0]} receiveShadow>
        <planeGeometry args={[30, 16]} />
        <meshStandardMaterial color="#160d20" metalness={0.42} roughness={0.36} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, isNarrow ? -3.33 : -1.605, 0]}>
        <ringGeometry args={[2.8, 7.8, 96]} />
        <meshBasicMaterial color="#6425a8" transparent opacity={0.17} />
      </mesh>
      {items.map((item, index) => (
        <ProductDisplay key={item.id} item={item} index={index} position={positions[index]} />
      ))}
      <ContactShadows position={[0, isNarrow ? -3.3 : -1.58, 0]} opacity={0.48} scale={16} blur={2.8} far={5} color="#08040d" />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.16}
        minPolarAngle={Math.PI / 2.8}
        maxPolarAngle={Math.PI / 1.9}
      />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.28} luminanceThreshold={0.62} luminanceSmoothing={0.85} />
        <Vignette eskil={false} offset={0.18} darkness={0.62} />
      </EffectComposer>
    </>
  );
}

export default function ProductShowroomCanvas({ products }: { products: Product[] }) {
  const items = useMemo<ShowroomItem[]>(() => products.slice(0, 4).map((product) => ({
    id: product.id,
    slug: product.slug,
    name: product.name,
    price: Number(product.basePrice),
    image: product.images?.find((image) => image.isPrimary)?.url || product.images?.[0]?.url || "",
    category: product.category?.name || "VYQOUR collection",
  })), [products]);

  return (
    <div className="product-showroom-canvas" aria-label="Interactive 3D product showroom">
      <Canvas
        camera={{ position: [0, 0.25, 10.8], fov: 37 }}
        dpr={[1, 1.45]}
        shadows
        gl={{ antialias: true, alpha: false, powerPreference: "default" }}
        fallback={
          <div className="experience-canvas-fallback" role="status">
            <span className="experience-canvas-fallback__eyebrow">VYQOUR / PRODUCT SHOWROOM</span>
            <strong>3D rendering is unavailable in this browser.</strong>
            <span>Enable hardware acceleration or open this page in a browser with WebGL support.</span>
          </div>
        }
      >
        <Suspense fallback={null}>
          <ShowroomScene items={items} />
        </Suspense>
      </Canvas>
      <p className="product-showroom-hint">Drag to look around · Select a display to view the product</p>
    </div>
  );
}
