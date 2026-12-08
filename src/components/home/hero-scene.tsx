"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";
import type { MotionValue } from "motion/react";
import * as THREE from "three";
import type { RoleId } from "@/content/types";
import { readRole, setRole, subscribeRole } from "@/lib/role-store";

// One speech bubble per path: the InteractUp logo is a pair of speech bubbles, and the four paths are the site's spine.
const BUBBLES: { id: RoleId; token: string; position: [number, number, number]; scale: number; mirror?: boolean; tilt: number }[] = [
  { id: "student", token: "--path-student", position: [-0.95, 0.75, 0.3], scale: 1.15, tilt: 0.12 },
  { id: "college", token: "--path-college", position: [1.35, 1.15, -0.9], scale: 0.85, mirror: true, tilt: -0.18 },
  { id: "brand", token: "--path-brand", position: [1.05, -0.95, 0.4], scale: 0.8, mirror: true, tilt: 0.1 },
  { id: "founder", token: "--path-founder", position: [-1.15, -1.25, -0.5], scale: 0.7, tilt: -0.08 },
];

// Small "typing" dots that drift around the bubbles, in the same colours.
const DOTS: { token: string; position: [number, number, number]; size: number }[] = [
  { token: "--path-student", position: [0.4, 1.9, -1.2], size: 0.16 },
  { token: "--path-college", position: [-2.1, 0.1, -0.8], size: 0.12 },
  { token: "--path-brand", position: [2.3, 0.1, -0.4], size: 0.14 },
  { token: "--path-founder", position: [0.35, -1.7, 0.2], size: 0.16 },
  { token: "--path-student", position: [2.1, -1.8, -1.4], size: 0.1 },
  { token: "--path-college", position: [-0.2, 0.05, -1.6], size: 0.13 },
];

// "sides" layout: the bubbles sit like stickers on both sides of a centred headline.
// Positions are fractions of the visible width and height, so they follow the window size.
const SIDES: Record<RoleId, { at: [number, number, number]; scale: number }> = {
  student: { at: [-0.37, 0.22, 0.3], scale: 0.42 },
  founder: { at: [-0.43, -0.05, -0.4], scale: 0.3 },
  college: { at: [0.4, 0.2, -0.3], scale: 0.38 },
  brand: { at: [0.34, -0.17, 0.3], scale: 0.34 },
};
const SIDE_DOTS: [number, number][] = [
  [-0.3, 0.37],
  [0.31, 0.39],
  [-0.46, -0.02],
  [0.47, 0.01],
  [-0.38, -0.38],
  [0.39, -0.36],
];

export type SceneLayout = "cluster" | "sides";

/** Reads a CSS colour token (oklch) and converts it to an sRGB THREE.Color through a 1x1 canvas. */
function tokenColor(token: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(token).trim() || "#888";
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!ctx) return new THREE.Color("#888");
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return new THREE.Color().setRGB(r / 255, g / 255, b / 255, THREE.SRGBColorSpace);
}

/** A rounded speech bubble with a tail, extruded with a soft bevel. Built once and shared by every bubble. */
function useBubbleGeometry() {
  return useMemo(() => {
    const w = 1.8;
    const h = 1.25;
    const r = 0.45;
    const x = -w / 2;
    const y = -h / 2;
    const shape = new THREE.Shape();
    shape.moveTo(x + r, y);
    // Tail on the bottom edge, near the left.
    shape.lineTo(x + 0.45, y);
    shape.lineTo(x + 0.2, y - 0.42);
    shape.lineTo(x + 0.85, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.12,
      bevelSegments: 8,
      curveSegments: 24,
    });
    geometry.center();
    return geometry;
  }, []);
}

function Bubble({
  id,
  color,
  geometry,
  position,
  scale,
  mirror,
  tilt,
  selected,
  hovered,
  onHover,
  spread,
}: {
  id: RoleId;
  color: THREE.Color;
  geometry: THREE.BufferGeometry;
  position: [number, number, number];
  scale: number;
  mirror?: boolean;
  tilt: number;
  selected: boolean;
  hovered: boolean;
  onHover: (id: RoleId | null) => void;
  spread: React.RefObject<number>;
}) {
  const group = useRef<THREE.Group>(null);
  const base = useMemo(() => new THREE.Vector3(...position), [position]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const p = spread.current ?? 0;
    // Bubbles drift apart and turn away from each other as the visitor scrolls past the hero.
    const target = base.clone().multiplyScalar(1 + p * 0.55);
    g.position.lerp(target, 1 - Math.exp(-delta * 6));
    const side = Math.sign(base.x) || 1;
    // Each bubble also turns slightly towards the pointer on its own, so the cluster feels alive.
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, side * p * 0.9 + state.pointer.x * 0.25, 5, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.15 - p * 0.3, 5, delta);
    const goal = scale * (hovered ? 1.12 : selected ? 1.05 : 1);
    const next = THREE.MathUtils.damp(g.scale.y, goal, 8, delta);
    g.scale.set(mirror ? -next : next, next, next);
  });

  function click(event: ThreeEvent<MouseEvent>) {
    event.stopPropagation();
    // Picks the path; the hero's outputs, line and main button switch to it.
    setRole(id);
  }

  return (
    <group ref={group} position={position} rotation={[0, 0, tilt]}>
      <mesh
        geometry={geometry}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(id);
        }}
        onPointerOut={() => onHover(null)}
        onClick={click}
      >
        <meshPhysicalMaterial color={color} roughness={0.28} clearcoat={1} clearcoatRoughness={0.15} />
      </mesh>
      {/* The three dots of the InteractUp logo */}
      {[-0.42, 0, 0.42].map((dx) => (
        <mesh key={dx} position={[dx, 0.04, 0.3]}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial color="white" roughness={0.35} />
        </mesh>
      ))}
    </group>
  );
}

function Scene({
  progress,
  reducedMotion,
  small,
  layout,
}: {
  progress: MotionValue<number>;
  reducedMotion: boolean;
  small: boolean;
  layout: SceneLayout;
}) {
  const geometry = useBubbleGeometry();
  const viewport = useThree((state) => state.viewport);
  const colors = useMemo(() => Object.fromEntries(BUBBLES.map((b) => [b.id, tokenColor(b.token)])), []);
  const dotColors = useMemo(() => DOTS.map((d) => tokenColor(d.token)), []);
  const [hovered, setHovered] = useState<RoleId | null>(null);
  const selected = useSyncExternalStore(subscribeRole, readRole, () => null);
  const spread = useRef(0);
  const root = useRef<THREE.Group>(null);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const g = root.current;
    if (!g) return;
    const p = progress.get();
    spread.current = p;
    const strength = reducedMotion ? 0.05 : 0.22;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, state.pointer.x * strength, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * strength * 0.6 + p * 0.25, 4, delta);
    g.position.y = THREE.MathUtils.damp(g.position.y, p * 1.4, 6, delta);
  });


  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <directionalLight position={[-4, -2, 2]} intensity={0.5} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.5} position={[0, 3, 4]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={1} position={[-4, 0, 2]} scale={[2, 4, 1]} />
        <Lightformer form="circle" intensity={1.5} position={[4, -1, 3]} scale={2} />
      </Environment>
      <group ref={root} scale={small ? 0.82 : 1}>
        {BUBBLES.map((b) => (
          <Float key={b.id} enabled={!reducedMotion} speed={1.4} rotationIntensity={0.5} floatIntensity={0.9} floatingRange={[-0.08, 0.08]}>
            <Bubble
              {...b}
              position={
                layout === "sides"
                  ? [SIDES[b.id].at[0] * viewport.width, SIDES[b.id].at[1] * viewport.height, SIDES[b.id].at[2]]
                  : b.position
              }
              scale={layout === "sides" ? SIDES[b.id].scale : b.scale}
              color={colors[b.id]}
              geometry={geometry}
              selected={selected === b.id}
              hovered={hovered === b.id}
              onHover={setHovered}
              spread={spread}
            />
          </Float>
        ))}
        {DOTS.map((d, i) => (
          <Float key={i} enabled={!reducedMotion} speed={1.8} floatIntensity={1.4}>
            <mesh
              position={
                layout === "sides" ? [SIDE_DOTS[i][0] * viewport.width, SIDE_DOTS[i][1] * viewport.height, d.position[2]] : d.position
              }
            >
              <sphereGeometry args={[layout === "sides" ? d.size * 0.55 : d.size, 24, 24]} />
              <meshPhysicalMaterial color={dotColors[i]} roughness={0.25} clearcoat={1} />
            </mesh>
          </Float>
        ))}
      </group>
    </>
  );
}

export default function HeroScene({
  progress,
  active,
  reducedMotion,
  small,
  layout = "cluster",
  onReady,
}: {
  progress: MotionValue<number>;
  layout?: SceneLayout;
  /** False while the hero is off screen: rendering stops. */
  active: boolean;
  reducedMotion: boolean;
  small: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      flat
      // Phones draw at 1x; larger screens up to 1.25x. The scene is a few objects, so this stays light.
      dpr={small ? 1 : [1, 1.25]}
      camera={{ position: [0, 0, 8.2], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? (reducedMotion ? "demand" : "always") : "never"}
      onCreated={() => onReady()}
      aria-hidden
    >
      <Scene progress={progress} reducedMotion={reducedMotion} small={small} layout={layout} />
    </Canvas>
  );
}

