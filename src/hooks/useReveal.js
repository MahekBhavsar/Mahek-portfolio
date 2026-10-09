import { useEffect, useRef } from "react";

/**
 * Adds an "is-visible" class once the element scrolls into view.
 * Usage: const ref = useReveal(); <div ref={ref} className="reveal">
 */
export function useReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("is-visible");
        observer.unobserve(node);
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}
