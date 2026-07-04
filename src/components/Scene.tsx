import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls } from "@react-three/drei";
import type { Painting } from "../data/paintings";
import { getPaintingTransforms, getCameraKeyframes, SPACING } from "../lib/layout";
import CameraRig from "./CameraRig";
import ScrollWatcher from "./ScrollWatcher";
import PaintingFrame from "./PaintingFrame";
import Floor from "./Floor";
import FollowLight from "./FollowLight";

function GalleryContent({
  paintings,
  onFocusChange,
}: {
  paintings: Painting[];
  onFocusChange: (index: number) => void;
}) {
  const transforms = useMemo(() => getPaintingTransforms(paintings.length), [paintings.length]);
  const keyframes = useMemo(() => getCameraKeyframes(transforms), [transforms]);

  return (
    <>
      <CameraRig keyframes={keyframes} />
      <ScrollWatcher count={paintings.length} onChange={onFocusChange} />
      <Floor length={paintings.length * SPACING + 14} />
      <FollowLight />
      {paintings.map((painting, i) => (
        <PaintingFrame
          key={painting.id}
          painting={painting}
          position={transforms[i].position}
          rotationY={transforms[i].rotationY}
        />
      ))}
    </>
  );
}

export default function Scene({
  paintings,
  onFocusChange,
}: {
  paintings: Painting[];
  onFocusChange: (index: number) => void;
}) {
  return (
    <Canvas shadows camera={{ position: [0, 1.8, 6], fov: 50 }} dpr={[1, 1.75]}>
      <color attach="background" args={["#0a0a0d"]} />
      <fog attach="fog" args={["#0a0a0d", 5, 20]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 6, 4]} intensity={0.25} />
      <Suspense fallback={null}>
        <ScrollControls pages={paintings.length + 2} damping={0.3}>
          <GalleryContent paintings={paintings} onFocusChange={onFocusChange} />
        </ScrollControls>
      </Suspense>
    </Canvas>
  );
}
