import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Painting } from "../data/paintings";

const FRAME_WIDTH = 2.3;
const MAT_BORDER = 0.16;
const FILLET = 0.03;
const FRAME_BORDER = 0.13;

// Each layer's front face must sit further forward (closer to 0) than the
// layer behind it, or a wider/farther layer will visually cover a narrower one.
const FRAME_DEPTH = 0.07;
const FILLET_DEPTH = 0.02;
const MAT_DEPTH = 0.02;
const LAYER_STEP = 0.018;

const FRAME_FRONT = -3 * LAYER_STEP;
const FILLET_FRONT = -2 * LAYER_STEP;
const MAT_FRONT = -1 * LAYER_STEP;

export default function PaintingFrame({
  painting,
  position,
  rotationY,
}: {
  painting: Painting;
  position: THREE.Vector3;
  rotationY: number;
}) {
  const texture = useTexture(painting.image);
  const groupRef = useRef<THREE.Group>(null);

  const width = FRAME_WIDTH;
  const height = width / painting.aspect;
  const matW = width + MAT_BORDER * 2;
  const matH = height + MAT_BORDER * 2;
  const filletW = matW + FILLET * 2;
  const filletH = matH + FILLET * 2;
  const outerW = filletW + FRAME_BORDER * 2;
  const outerH = filletH + FRAME_BORDER * 2;

  useFrame((state) => {
    if (!groupRef.current) return;
    const dist = Math.abs(state.camera.position.z - position.z);
    const focus = THREE.MathUtils.clamp(1 - dist / 5, 0, 1);
    groupRef.current.rotation.y =
      rotationY + Math.sin(state.clock.elapsedTime * 0.35) * 0.035 * focus;
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, FRAME_FRONT - FRAME_DEPTH / 2]} castShadow receiveShadow>
        <boxGeometry args={[outerW, outerH, FRAME_DEPTH]} />
        <meshStandardMaterial color="#231708" roughness={0.55} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0, FILLET_FRONT - FILLET_DEPTH / 2]}>
        <boxGeometry args={[filletW, filletH, FILLET_DEPTH]} />
        <meshStandardMaterial color="#c9a55c" roughness={0.35} metalness={0.65} />
      </mesh>
      <mesh position={[0, 0, MAT_FRONT - MAT_DEPTH / 2]}>
        <boxGeometry args={[matW, matH, MAT_DEPTH]} />
        <meshStandardMaterial color="#ece5d4" roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}
