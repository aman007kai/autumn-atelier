import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FollowLight() {
  const light = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!light.current) return;
    light.current.position.set(
      state.camera.position.x,
      state.camera.position.y + 1.4,
      state.camera.position.z - 2.2
    );
  });

  return <pointLight ref={light} intensity={18} distance={11} decay={2} color="#fff1d8" />;
}
