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

// Keyframes: [entrance, one stop per painting, exit] — length = paintings.length + 2.
export function getCameraKeyframes(transforms: PaintingTransform[]): CameraKeyframe[] {
  const first = transforms[0]?.position ?? new THREE.Vector3(0, EYE_HEIGHT, 0);
  const last = transforms[transforms.length - 1]?.position ?? first;

  const entrance: CameraKeyframe = {
    position: new THREE.Vector3(0, EYE_HEIGHT + 0.1, first.z + 6),
    look: first.clone(),
  };
  const stops: CameraKeyframe[] = transforms.map((t) => ({
    position: new THREE.Vector3(t.position.x * 0.18, EYE_HEIGHT, t.position.z + 3.2),
    look: t.position.clone(),
  }));
  const exit: CameraKeyframe = {
    position: new THREE.Vector3(0, EYE_HEIGHT + 0.1, last.z - 5),
    look: new THREE.Vector3(0, EYE_HEIGHT, last.z - 11),
  };
  return [entrance, ...stops, exit];
}

// -1 = hero/entrance, 0..count-1 = a painting, count = the closing "about" stop.
export function focusIndexFromOffset(offset: number, count: number): number {
  const n = count + 1;
  const t = THREE.MathUtils.clamp(offset, 0, 1) * n;
  const rounded = Math.round(t);
  return THREE.MathUtils.clamp(rounded - 1, -1, count);
}
