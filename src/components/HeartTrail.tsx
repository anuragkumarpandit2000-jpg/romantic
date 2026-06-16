"use client";

import { useEffect, useState } from "react";

type Heart = {
  id: number;
  x: number;
  y: number;
};

export default function HeartTrail() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [lastSpawn, setLastSpawn] = useState(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      // Spawn limit
      if (Date.now() - lastSpawn < 40) return;

      // Glass card detect
      const card = document.querySelector(".glass-card");

      if (card instanceof HTMLElement) {
        const rect = card.getBoundingClientRect();

        const padding = 30;

        const insideCardArea =
          e.clientX >= rect.left - padding &&
          e.clientX <= rect.right + padding &&
          e.clientY >= rect.top - padding &&
          e.clientY <= rect.bottom + padding;

        if (insideCardArea) {
          setHearts([]);
          return;
        }
      }

      setLastSpawn(Date.now());

      const newHeart = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
      };

      setHearts((prev) => [...prev.slice(-9), newHeart]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((heart) => heart.id !== newHeart.id));
      }, 2000);
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, [lastSpawn]);

  return (
    <>
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="fixed pointer-events-none z-50 text-lg"
          style={{
            left: heart.x,
            top: heart.y,
            transform: "translate(-50%, -50%)",
            opacity: 0.8,
            transition: "all 0.25s linear",
          }}
        >
          💖
        </span>
      ))}
    </>
  );
}
