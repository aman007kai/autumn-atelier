import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";
import type { CameraKeyframe } from "../lib/layout";

export default function CameraRig({ keyframes }: { keyframes: CameraKeyframe[] }) {
  const scroll = useScroll();
  const smoothedPos = useRef(keyframes[0].position.clone());
  const smoothedLook = useRef(keyframes[0].look.clone());
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());

  useFrame((state) => {
    const n = keyframes.length - 1;
    const t = THREE.MathUtils.clamp(scroll.offset, 0, 1) * n;
    const idx = Math.min(Math.floor(t), n - 1);
    const frac = t - idx;
    const a = keyframes[idx];
    const b = keyframes[idx + 1];

    targetPos.current.lerpVectors(a.position, b.position, frac);
    targetLook.current.lerpVectors(a.look, b.look, frac);

    smoothedPos.current.lerp(targetPos.current, 0.08);
    smoothedLook.current.lerp(targetLook.current, 0.08);

    state.camera.position.copy(smoothedPos.current);
    state.camera.lookAt(smoothedLook.current);
  });

  return null;
}
