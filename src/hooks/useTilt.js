import { useRef } from "react";

/**
 * Returns mouse handlers that apply a subtle 3D tilt + gloss highlight to a card.
 */
export function useTilt(strength = 10) {
  const ref = useRef(null);

  const onMouseMove = (e) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * strength * 2;
    const rotateX = (0.5 - py) * strength * 2;
    node.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    node.style.setProperty("--glow-x", `${px * 100}%`);
    node.style.setProperty("--glow-y", `${py * 100}%`);
  };

  const onMouseLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return { ref, onMouseMove, onMouseLeave };
}
