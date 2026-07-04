import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import type { Painting } from "../data/paintings";

const FRAME_WIDTH = 2.3;
const FRAME_DEPTH = 0.08;
const MAT_BORDER = 0.12;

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

  useFrame((state) => {
    if (!groupRef.current) return;
    const dist = Math.abs(state.camera.position.z - position.z);
    const focus = THREE.MathUtils.clamp(1 - dist / 5, 0, 1);
    groupRef.current.rotation.y =
      rotationY + Math.sin(state.clock.elapsedTime * 0.35) * 0.035 * focus;
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0, -FRAME_DEPTH]} castShadow receiveShadow>
        <boxGeometry
          args={[width + MAT_BORDER * 2, height + MAT_BORDER * 2, FRAME_DEPTH]}
        />
        <meshStandardMaterial color="#231b12" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}
