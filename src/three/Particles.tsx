import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Particles — ~600 soft, round biological motes drifting in a large
 * spherical volume. The sprite is a radial-gradient canvas texture
 * generated locally (no external assets). Colours mix crystal blue,
 * electric violet and brand green via vertex colours.
 */

const PARTICLE_COUNT = 600;
const VOLUME_RADIUS = 7.5;

// Slightly deepened tints of the palette so the motes stay visible
// against the site's white background.
const PALETTE: readonly THREE.Color[] = [
  new THREE.Color("#A9C6FF"), // crystal blue
  new THREE.Color("#7655F5"), // electric violet
  new THREE.Color("#35C26E"), // brand green
  new THREE.Color("#0E9F5A"), // deep brand green
];

/** Deterministic PRNG so the field is stable between renders/mounts. */
function mulberry32(seed: number): () => number {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createSpriteTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;

  const context = canvas.getContext("2d");
  if (context) {
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.35, "rgba(255, 255, 255, 0.85)");
    gradient.addColorStop(0.7, "rgba(255, 255, 255, 0.28)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function Particles(): React.JSX.Element {
  const pointsRef = useRef<THREE.Points>(null!);

  const spriteTexture = useMemo<THREE.Texture>(() => createSpriteTexture(), []);

  const geometry = useMemo<THREE.BufferGeometry>(() => {
    const random = mulberry32(20261209);
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const direction = new THREE.Vector3();

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      // Uniform-ish points inside a sphere, pushed slightly outward so
      // the field reads as a volume rather than a dense core.
      direction
        .set(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1)
        .normalize();
      const radius = VOLUME_RADIUS * (0.25 + 0.75 * Math.cbrt(random()));
      positions[i * 3] = direction.x * radius;
      positions[i * 3 + 1] = direction.y * radius * 0.72;
      positions[i * 3 + 2] = direction.z * radius - 1.5;

      const color = PALETTE[Math.floor(random() * PALETTE.length)];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    bufferGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return bufferGeometry;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      spriteTexture.dispose();
    };
  }, [geometry, spriteTexture]);

  useFrame((state, delta) => {
    const points = pointsRef.current;
    if (!points) return;
    points.rotation.y += delta * 0.022;
    points.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.07) * 0.04;
    points.position.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.18;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.17}
        map={spriteTexture}
        vertexColors
        transparent
        opacity={0.72}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
