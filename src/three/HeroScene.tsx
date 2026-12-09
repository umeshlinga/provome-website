import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Helix } from "./Helix";
import { Particles } from "./Particles";
import { Molecules } from "./Molecules";

/**
 * HeroScene — the main Provome hero scene.
 *
 * Full-bleed transparent <Canvas> holding the glass DNA helix
 * (right of centre), a drifting particle field and small background
 * molecules, lit by white key light plus violet and crystal-blue accents.
 *
 * Scroll journey: the parent passes `scrollRef`, whose `.current`
 * holds page-scroll progress through the hero (0..1). Inside useFrame
 * that progress eases the camera from z = 9 to z = 6.2, lifts it
 * slightly, and rotates the helix wrapper group a controlled amount.
 * The pointer subtly offsets a violet point light and the camera's
 * lookAt target. All smoothing uses THREE.MathUtils.damp — no GSAP.
 */

const ELECTRIC_VIOLET = "#7655F5";
const CRYSTAL_LIGHT = "#9DB9F2";

export interface HeroSceneProps {
  scrollRef: React.RefObject<number>;
}

function SceneContents({ scrollRef }: HeroSceneProps): React.JSX.Element {
  const helixWrapRef = useRef<THREE.Group>(null!);
  const violetLightRef = useRef<THREE.PointLight>(null!);
  const lookTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0.4, 0, 0));

  useFrame((state, delta) => {
    const progress = THREE.MathUtils.clamp(scrollRef.current ?? 0, 0, 1);
    const pointer = state.pointer;
    const camera = state.camera;
    const smoothing = 2.6;

    // --- Scroll camera journey -------------------------------------
    const targetZ = THREE.MathUtils.lerp(9, 6.2, progress);
    const targetY = THREE.MathUtils.lerp(0, 0.55, progress);
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      targetZ,
      smoothing,
      delta,
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      targetY + pointer.y * 0.18,
      smoothing,
      delta,
    );
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pointer.x * 0.3,
      smoothing,
      delta,
    );

    // Look slightly right of centre (toward the helix), drifting a
    // little with the pointer and rising gently as the page scrolls.
    const lookTarget = lookTargetRef.current;
    lookTarget.x = THREE.MathUtils.damp(
      lookTarget.x,
      0.4 + pointer.x * 0.45,
      smoothing,
      delta,
    );
    lookTarget.y = THREE.MathUtils.damp(
      lookTarget.y,
      THREE.MathUtils.lerp(0, 0.3, progress) + pointer.y * 0.3,
      smoothing,
      delta,
    );
    camera.lookAt(lookTarget);

    // --- Controlled scroll rotation on the helix wrapper ------------
    // (The Helix itself keeps its own slow idle rotation inside.)
    const helixWrap = helixWrapRef.current;
    if (helixWrap) {
      helixWrap.rotation.y = THREE.MathUtils.damp(
        helixWrap.rotation.y,
        progress * Math.PI * 0.9,
        smoothing,
        delta,
      );
      helixWrap.rotation.x = THREE.MathUtils.damp(
        helixWrap.rotation.x,
        progress * 0.22,
        smoothing,
        delta,
      );
      const helixY = THREE.MathUtils.lerp(0, 0.35, progress);
      helixWrap.position.y = THREE.MathUtils.damp(
        helixWrap.position.y,
        helixY,
        smoothing,
        delta,
      );
    }

    // --- Pointer-responsive violet accent light ----------------------
    const violetLight = violetLightRef.current;
    if (violetLight) {
      violetLight.position.x = THREE.MathUtils.damp(
        violetLight.position.x,
        -3.5 + pointer.x * 2.4,
        3.2,
        delta,
      );
      violetLight.position.y = THREE.MathUtils.damp(
        violetLight.position.y,
        2.2 + pointer.y * 1.8,
        3.2,
        delta,
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[5, 8, 6]} intensity={1.35} />
      <pointLight
        ref={violetLightRef}
        position={[-3.5, 2.2, 4]}
        intensity={26}
        distance={18}
        decay={1.6}
        color={ELECTRIC_VIOLET}
      />
      <pointLight
        position={[4.5, -3, 3.5]}
        intensity={16}
        distance={16}
        decay={1.6}
        color={CRYSTAL_LIGHT}
      />

      <Particles />

      <group position={[0, 0, -1]}>
        <Molecules />
      </group>

      {/* Helix right of centre; wrapper carries the scroll rotation. */}
      <group ref={helixWrapRef} position={[2.2, 0, -0.4]}>
        <Helix />
      </group>
    </>
  );
}

export function HeroScene({ scrollRef }: HeroSceneProps): React.JSX.Element {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 45, near: 0.1, far: 100 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <SceneContents scrollRef={scrollRef} />
    </Canvas>
  );
}
