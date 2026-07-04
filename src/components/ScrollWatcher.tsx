import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { focusIndexFromOffset } from "../lib/layout";

export default function ScrollWatcher({
  count,
  onChange,
}: {
  count: number;
  onChange: (index: number) => void;
}) {
  const scroll = useScroll();
  const last = useRef(-2);

  useFrame(() => {
    const idx = focusIndexFromOffset(scroll.offset, count);
    if (idx !== last.current) {
      last.current = idx;
      onChange(idx);
    }
  });

  return null;
}
