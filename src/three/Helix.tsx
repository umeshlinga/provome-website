import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Helix — a translucent glass DNA double helix built entirely from
 * primitives: instanced-style sphere nodes along two intertwined helical
 * paths, joined by thin cylinder rungs for each base pair.
 *
 * Renders a bare <group> (no Canvas) so a parent scene can place,
 * scale and scroll-rotate it.
 */

const BASE_PAIRS = 34;
const HELIX_RADIUS = 0.85;
const HELIX_HEIGHT = 6.4;
const TURNS = 3.1;

const CRYSTAL_BLUE = "#DCE8FF";
const STRAND_BLUE = "#9DB9F2";
const ELECTRIC_VIOLET = "#7655F5";
const BRAND_GREEN = "#35C26E";
const BRAND_GREEN_DEEP = "#0E9F5A";

interface BasePair {
  index: number;
  strandA: [number, number, number];
  strandB: [number, number, number];
  midpoint: [number, number, number];
  length: number;
  quaternion: THREE.Quaternion;
  rungColor: string;
}

function buildBasePairs(): BasePair[] {
  const pairs: BasePair[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < BASE_PAIRS; i += 1) {
    const t = i / (BASE_PAIRS - 1);
    const angle = t * Math.PI * 2 * TURNS;
    const y = (t - 0.5) * HELIX_HEIGHT;

    const a = new THREE.Vector3(
      Math.cos(angle) * HELIX_RADIUS,
      y,
      Math.sin(angle) * HELIX_RADIUS,
    );
    const b = new THREE.Vector3(
      Math.cos(angle + Math.PI) * HELIX_RADIUS,
      y,
      Math.sin(angle + Math.PI) * HELIX_RADIUS,
    );

    const direction = b.clone().sub(a);
    const length = direction.length();
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      up,
      direction.clone().normalize(),
    );
    const midpoint = a.clone().add(b).multiplyScalar(0.5);

    // Every fourth rung is green; the rest alternate the two brand greens
    // and a soft violet so the ladder reads as coloured base pairs.
    const rungColor =
      i % 4 === 0
        ? BRAND_GREEN
        : i % 4 === 2
          ? BRAND_GREEN_DEEP
          : ELECTRIC_VIOLET;

    pairs.push({
      index: i,
      strandA: [a.x, a.y, a.z],
      strandB: [b.x, b.y, b.z],
      midpoint: [midpoint.x, midpoint.y, midpoint.z],
      length,
      quaternion,
      rungColor,
    });
  }

  return pairs;
}

export function Helix(): React.JSX.Element {
  const groupRef = useRef<THREE.Group>(null!);
  const pairs = useMemo<BasePair[]>(buildBasePairs, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    // Slow idle rotation with a very gentle tilt sway.
    group.rotation.y += delta * 0.18;
    group.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.06;
    group.rotation.z = Math.cos(state.clock.elapsedTime * 0.14) * 0.03;
  });

  return (
    <group ref={groupRef}>
      {pairs.map((pair) => (
        <group key={pair.index}>
          {/* Strand A — crystal blue glass node */}
          <mesh position={pair.strandA}>
            <sphereGeometry args={[0.155, 24, 24]} />
            <meshPhysicalMaterial
              color={STRAND_BLUE}
              emissive={CRYSTAL_BLUE}
              emissiveIntensity={0.12}
              roughness={0.12}
              metalness={0}
              transmission={0.72}
              thickness={0.6}
              ior={1.35}
              transparent
              opacity={0.82}
            />
          </mesh>

          {/* Strand B — electric violet glass node */}
          <mesh position={pair.strandB}>
            <sphereGeometry args={[0.155, 24, 24]} />
            <meshPhysicalMaterial
              color={ELECTRIC_VIOLET}
              emissive={ELECTRIC_VIOLET}
              emissiveIntensity={0.1}
              roughness={0.12}
              metalness={0}
              transmission={0.72}
              thickness={0.6}
              ior={1.35}
              transparent
              opacity={0.82}
            />
          </mesh>

          {/* Rung — the base-pair connection between the two strands */}
          <mesh
            position={pair.midpoint}
            quaternion={pair.quaternion}
            scale={[1, pair.length, 1]}
          >
            <cylinderGeometry args={[0.032, 0.032, 1, 10]} />
            <meshStandardMaterial
              color={pair.rungColor}
              roughness={0.35}
              metalness={0.05}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
