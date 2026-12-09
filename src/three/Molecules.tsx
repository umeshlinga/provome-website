import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Molecules — a small cluster of three ball-and-stick molecular
 * structures built from sphere atoms and cylinder bonds. Each molecule
 * sits at its own position/scale and rotates gently on its own axis.
 * All conceptual artwork; no labels.
 */

const ELECTRIC_VIOLET = "#7655F5";
const STRAND_BLUE = "#9DB9F2";
const CRYSTAL_BLUE = "#DCE8FF";
const BRAND_GREEN = "#35C26E";
const BRAND_GREEN_DEEP = "#0E9F5A";
const CHARCOAL = "#111218";

interface AtomSpec {
  position: [number, number, number];
  radius: number;
  color: string;
}

interface BondSpec {
  from: number;
  to: number;
}

interface MoleculeSpec {
  position: [number, number, number];
  scale: number;
  rotationSpeed: number;
  tilt: [number, number, number];
  atoms: AtomSpec[];
  bonds: BondSpec[];
}

interface BondGeometry {
  midpoint: [number, number, number];
  length: number;
  quaternion: THREE.Quaternion;
}

const MOLECULES: readonly MoleculeSpec[] = [
  {
    // Ring-like structure, upper left background.
    position: [-3.4, 1.5, -2.2],
    scale: 0.62,
    rotationSpeed: 0.22,
    tilt: [0.4, 0, 0.25],
    atoms: [
      { position: [0, 0.55, 0], radius: 0.2, color: ELECTRIC_VIOLET },
      { position: [0.52, 0.17, 0.1], radius: 0.17, color: STRAND_BLUE },
      { position: [0.32, -0.45, -0.08], radius: 0.17, color: BRAND_GREEN },
      { position: [-0.32, -0.45, 0.08], radius: 0.17, color: STRAND_BLUE },
      { position: [-0.52, 0.17, -0.1], radius: 0.17, color: BRAND_GREEN_DEEP },
      { position: [0, 0, 0.35], radius: 0.13, color: CRYSTAL_BLUE },
    ],
    bonds: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 2, to: 3 },
      { from: 3, to: 4 },
      { from: 4, to: 0 },
      { from: 5, to: 0 },
      { from: 5, to: 2 },
    ],
  },
  {
    // Branched chain, lower left background.
    position: [-2.7, -1.7, -1.4],
    scale: 0.52,
    rotationSpeed: -0.17,
    tilt: [0.2, 0.5, -0.3],
    atoms: [
      { position: [-0.6, 0, 0], radius: 0.18, color: BRAND_GREEN },
      { position: [-0.2, 0.28, 0.12], radius: 0.16, color: STRAND_BLUE },
      { position: [0.22, 0.05, -0.1], radius: 0.19, color: ELECTRIC_VIOLET },
      { position: [0.62, 0.34, 0.14], radius: 0.15, color: BRAND_GREEN_DEEP },
      { position: [0.3, -0.42, 0.2], radius: 0.14, color: CRYSTAL_BLUE },
    ],
    bonds: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
      { from: 2, to: 3 },
      { from: 2, to: 4 },
    ],
  },
  {
    // Compact cluster, lower right background.
    position: [3.6, -1.9, -2.6],
    scale: 0.58,
    rotationSpeed: 0.14,
    tilt: [-0.3, 0.2, 0.4],
    atoms: [
      { position: [0, 0, 0], radius: 0.22, color: ELECTRIC_VIOLET },
      { position: [0.5, 0.3, 0.1], radius: 0.15, color: BRAND_GREEN },
      { position: [-0.45, 0.35, -0.12], radius: 0.15, color: STRAND_BLUE },
      { position: [0.1, -0.5, 0.22], radius: 0.15, color: BRAND_GREEN_DEEP },
      { position: [-0.2, -0.15, -0.45], radius: 0.13, color: CHARCOAL },
    ],
    bonds: [
      { from: 0, to: 1 },
      { from: 0, to: 2 },
      { from: 0, to: 3 },
      { from: 0, to: 4 },
    ],
  },
];

function bondGeometry(atomA: AtomSpec, atomB: AtomSpec): BondGeometry {
  const a = new THREE.Vector3(...atomA.position);
  const b = new THREE.Vector3(...atomB.position);
  const direction = b.clone().sub(a);
  const length = direction.length();
  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize(),
  );
  const midpoint = a.add(b).multiplyScalar(0.5);
  return {
    midpoint: [midpoint.x, midpoint.y, midpoint.z],
    length,
    quaternion,
  };
}

function Molecule({ spec }: { spec: MoleculeSpec }): React.JSX.Element {
  const groupRef = useRef<THREE.Group>(null!);

  const bonds = useMemo<BondGeometry[]>(
    () =>
      spec.bonds.map((bond) =>
        bondGeometry(spec.atoms[bond.from], spec.atoms[bond.to]),
      ),
    [spec],
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    group.rotation.y += delta * spec.rotationSpeed;
    group.rotation.x =
      spec.tilt[0] + Math.sin(state.clock.elapsedTime * 0.25) * 0.05;
  });

  return (
    <group
      ref={groupRef}
      position={spec.position}
      scale={spec.scale}
      rotation={spec.tilt}
    >
      {bonds.map((bond, index) => (
        <mesh
          key={`bond-${index}`}
          position={bond.midpoint}
          quaternion={bond.quaternion}
          scale={[1, bond.length, 1]}
        >
          <cylinderGeometry args={[0.045, 0.045, 1, 10]} />
          <meshStandardMaterial
            color={CRYSTAL_BLUE}
            roughness={0.3}
            metalness={0.05}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
      {spec.atoms.map((atom, index) => (
        <mesh key={`atom-${index}`} position={atom.position}>
          <sphereGeometry args={[atom.radius, 24, 24]} />
          <meshPhysicalMaterial
            color={atom.color}
            roughness={0.15}
            metalness={0}
            transmission={0.55}
            thickness={0.5}
            ior={1.35}
            transparent
            opacity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Molecules(): React.JSX.Element {
  return (
    <group>
      {MOLECULES.map((spec, index) => (
        <Molecule key={`molecule-${index}`} spec={spec} />
      ))}
    </group>
  );
}
