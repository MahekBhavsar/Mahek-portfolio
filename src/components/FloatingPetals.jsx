import { useMemo } from "react";
import "./FloatingPetals.css";

const SPARKLE = "✦";

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export default function FloatingPetals({ count = 14 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: randomBetween(2, 98),
        size: randomBetween(10, 22),
        duration: randomBetween(10, 20),
        delay: randomBetween(0, 14),
        drift: randomBetween(-60, 60),
        isSparkle: i % 3 === 0,
      })),
    [count]
  );

  return (
    <div className="floating-petals" aria-hidden="true">
      {items.map((item) => (
        <span
          key={item.id}
          className={item.isSparkle ? "floating-petals__sparkle" : "floating-petals__petal"}
          style={{
            left: `${item.left}%`,
            fontSize: item.isSparkle ? `${item.size * 0.7}px` : undefined,
            width: item.isSparkle ? undefined : `${item.size}px`,
            height: item.isSparkle ? undefined : `${item.size * 0.7}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            "--drift": `${item.drift}px`,
          }}
        >
          {item.isSparkle ? SPARKLE : null}
        </span>
      ))}
    </div>
  );
}
