import * as THREE from "three";

export const SPACING = 6;
export const SIDE_OFFSET = 2.8;
export const EYE_HEIGHT = 1.7;

export interface PaintingTransform {
  position: THREE.Vector3;
  rotationY: number;
}

export function getPaintingTransforms(count: number): PaintingTransform[] {
  return Array.from({ length: count }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -i * SPACING;
    const x = side * SIDE_OFFSET;
    const rotationY = side * -0.55;
    return { position: new THREE.Vector3(x, EYE_HEIGHT, z), rotationY };
  });
}

export interface CameraKeyframe {
  position: THREE.Vector3;
  look: THREE.Vector3;
}

export function getCameraKeyframes(transforms: PaintingTransform[]): CameraKeyframe[] {
  const first = transforms[0]?.position ?? new THREE.Vector3(0, EYE_HEIGHT, 0);
  const entrance: CameraKeyframe = {
    position: new THREE.Vector3(0, EYE_HEIGHT + 0.1, first.z + 6),
    look: first.clone(),
  };
  const stops: CameraKeyframe[] = transforms.map((t) => ({
    position: new THREE.Vector3(t.position.x * 0.18, EYE_HEIGHT, t.position.z + 3.2),
    look: t.position.clone(),
  }));
  return [entrance, ...stops];
}

export function focusIndexFromOffset(offset: number, count: number): number {
  const n = count;
  const t = THREE.MathUtils.clamp(offset, 0, 1) * n;
  const rounded = Math.round(t);
  return THREE.MathUtils.clamp(rounded - 1, -1, count - 1);
}
