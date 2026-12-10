import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * EvidenceNetwork — an evidence graph that answers back: ~26 nodes
 * joined by fine lines, arranged as a loose, mostly-flat network.
 *
 * Node colours carry the Provome evidence story:
 *   violet        (#7655F5) — evidence sources
 *   deep crystal  (#4E7CD6) — verified
 *   pale crystal  (#B9D0FF) — candidates
 *
 * The graph sways almost imperceptibly, each node gently pulses on a
 * sine, and the whole cluster floats via drei <Float>. When the
 * visitor's pointer moves over the scene, nearby nodes calmly brighten
 * and lean a few millimetres toward it — damped, slow, never eager.
 * Exported as `EvidenceNetworkScene`, which renders its own
 * transparent <Canvas> that fills its parent.
 */

const NODE_COUNT = 26;

const ELECTRIC_VIOLET = "#7655F5";
const VERIFIED_BLUE = "#4E7CD6";
const VERIFIED_BLUE_DEEP = "#3D63B8";
const CRYSTAL_BLUE = "#B9D0FF";
const CRYSTAL_LIGHT = "#9DB9F2";
const LINE_COLOR = "#7655F5";

type NodeKind = "source" | "verified" | "candidate";

interface NetworkNode {
  position: [number, number, number];
  radius: number;
  color: string;
  kind: NodeKind;
  phase: number;
}

interface NetworkData {
  nodes: NetworkNode[];
  lineGeometry: THREE.BufferGeometry;
}

/** Deterministic PRNG so the graph layout is stable between mounts. */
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

function kindForIndex(index: number): NodeKind {
  if (index % 3 === 0) return "verified";
  if (index % 3 === 1) return "source";
  return "candidate";
}

function colorForKind(kind: NodeKind, index: number): string {
  switch (kind) {
    case "verified":
      return index % 6 === 0 ? VERIFIED_BLUE_DEEP : VERIFIED_BLUE;
    case "source":
      return ELECTRIC_VIOLET;
    case "candidate":
      return CRYSTAL_BLUE;
  }
}

function buildNetwork(): NetworkData {
  const random = mulberry32(4102026);
  const nodes: NetworkNode[] = [];

  for (let i = 0; i < NODE_COUNT; i += 1) {
    // Loose disc layout: clustered centre, sparse rim, shallow depth
    // so the graph keeps its 2D-feeling readability.
    const angle = random() * Math.PI * 2;
    const radius = 0.5 + Math.pow(random(), 0.7) * 2.1;
    const kind = kindForIndex(i);
    nodes.push({
      position: [
        Math.cos(angle) * radius * 1.25,
        Math.sin(angle) * radius * 0.82,
        (random() - 0.5) * 1.1,
      ],
      radius: 0.075 + random() * 0.055,
      color: colorForKind(kind, i),
      kind,
      phase: random() * Math.PI * 2,
    });
  }

  // Connect each node to its two nearest neighbours (deduplicated).
  const edgeKeys = new Set<string>();
  const linePositions: number[] = [];
  const vectors = nodes.map((node) => new THREE.Vector3(...node.position));

  nodes.forEach((node, i) => {
    const neighbours = vectors
      .map((vector, j) => ({ j, distance: vector.distanceTo(vectors[i]) }))
      .filter((entry) => entry.j !== i)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2);

    neighbours.forEach(({ j }) => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (edgeKeys.has(key)) return;
      edgeKeys.add(key);
      linePositions.push(
        node.position[0],
        node.position[1],
        node.position[2],
        nodes[j].position[0],
        nodes[j].position[1],
        nodes[j].position[2],
      );
    });
  });

  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(linePositions), 3),
  );

  return { nodes, lineGeometry };
}

function NetworkGraph(): React.JSX.Element {
  const groupRef = useRef<THREE.Group>(null!);
  const nodeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const { nodes, lineGeometry } = useMemo<NetworkData>(buildNetwork, []);
  const gl = useThree((s) => s.gl);
  const pointerLive = useRef(0);
  const pointerSeen = useRef(false);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  // The scene only answers while the pointer is actually over it.
  useEffect(() => {
    const el = gl.domElement;
    const on = () => {
      pointerSeen.current = true;
    };
    const off = () => {
      pointerSeen.current = false;
    };
    el.addEventListener("pointermove", on);
    el.addEventListener("pointerleave", off);
    return () => {
      el.removeEventListener("pointermove", on);
      el.removeEventListener("pointerleave", off);
    };
  }, [gl]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (group) {
      // Barely-there oscillation only (founder's motion rule: no zooming,
      // no busy movement). A flat disc spun continuously would also pass
      // through edge-on moments where the network collapses to a sliver.
      group.rotation.y = Math.sin(state.clock.elapsedTime * 0.07) * 0.1;
      group.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.05) * 0.03;
    }

    // Pointer presence eases in and out, so the response never snaps.
    pointerLive.current = THREE.MathUtils.damp(
      pointerLive.current,
      pointerSeen.current ? 1 : 0,
      3.5,
      delta,
    );
    const presence = pointerLive.current;

    // Pointer position in the graph's local space (z ≈ 0 plane). The
    // group sits at [0, -0.55, 0] at scale 1.22; its sway is ±0.1 rad at
    // most, small enough to ignore for a proximity falloff.
    const cam = state.camera as THREE.PerspectiveCamera;
    const viewH =
      2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * cam.position.z;
    const viewW = viewH * (state.size.width / Math.max(1, state.size.height));
    const localX = (state.pointer.x * viewW * 0.5) / 1.22;
    const localY = (state.pointer.y * viewH * 0.5 + 0.55) / 1.22;
    const REACH = 1.2;

    const elapsed = state.clock.elapsedTime;
    nodes.forEach((node, index) => {
      const mesh = nodeRefs.current[index];
      if (!mesh) return;
      const scale = 1 + Math.sin(elapsed * 0.7 + node.phase) * 0.05;
      mesh.scale.setScalar(scale);

      const material = mesh.material as THREE.MeshPhysicalMaterial;
      const baseGlow = node.kind === "candidate" ? 0.08 : 0.16;
      let targetGlow = baseGlow;
      let targetX = node.position[0];
      let targetY = node.position[1];
      if (presence > 0.01) {
        const dx = localX - node.position[0];
        const dy = localY - node.position[1];
        const dist = Math.hypot(dx, dy);
        const fall = Math.max(0, 1 - dist / REACH);
        const pull = fall * fall * presence;
        targetGlow = baseGlow + pull * 0.9;
        // Lean toward the pointer by at most ~7% of the way there.
        targetX = node.position[0] + dx * pull * 0.07;
        targetY = node.position[1] + dy * pull * 0.07;
      }
      material.emissiveIntensity = THREE.MathUtils.damp(
        material.emissiveIntensity,
        targetGlow,
        5,
        delta,
      );
      mesh.position.x = THREE.MathUtils.damp(mesh.position.x, targetX, 5, delta);
      mesh.position.y = THREE.MathUtils.damp(mesh.position.y, targetY, 5, delta);
    });
  });

  return (
    <Float speed={0.45} rotationIntensity={0.05} floatIntensity={0.18}>
      <group ref={groupRef} position={[0, -0.55, 0]} scale={1.22}>
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial
            color={LINE_COLOR}
            transparent
            opacity={0.32}
          />
        </lineSegments>

        {nodes.map((node, index) => (
          <mesh
            key={`node-${index}`}
            ref={(mesh: THREE.Mesh | null) => {
              nodeRefs.current[index] = mesh;
            }}
            position={node.position}
          >
            <sphereGeometry args={[node.radius, 20, 20]} />
            <meshPhysicalMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={node.kind === "candidate" ? 0.08 : 0.16}
              roughness={0.18}
              metalness={0}
              transmission={0.45}
              thickness={0.4}
              ior={1.35}
              transparent
              opacity={0.92}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export function EvidenceNetworkScene(): React.JSX.Element {
  // Reduced motion: render a single static frame, no animation loop.
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The render loop runs only while the scene is actually on screen in
  // a visible tab — no GPU work for a canvas nobody is looking at.
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(true);
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    let onScreen = true;
    let tabVisible = !document.hidden;
    const apply = () => setActive(onScreen && tabVisible);
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              onScreen = entries.some((e) => e.isIntersecting);
              apply();
            },
            { threshold: 0.05 },
          )
        : null;
    if (io) io.observe(el);
    const onVisibility = () => {
      tabVisible = !document.hidden;
      apply();
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (io) io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div ref={wrapRef} style={{ width: "100%", height: "100%" }}>
    <Canvas
      frameloop={reduceMotion || !active ? 'never' : 'always'}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.9], fov: 45, near: 0.1, far: 100 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <ambientLight intensity={0.95} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <pointLight
        position={[-4, 2, 4]}
        intensity={18}
        distance={16}
        decay={1.6}
        color={ELECTRIC_VIOLET}
      />
      <pointLight
        position={[4, -2.5, 3]}
        intensity={12}
        distance={14}
        decay={1.6}
        color={CRYSTAL_LIGHT}
      />
      <NetworkGraph />
    </Canvas>
    </div>
  );
}
