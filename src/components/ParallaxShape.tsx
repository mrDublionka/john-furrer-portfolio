"use client";

import { useEffect, useRef } from "react";

// Single global scroll listener shared by all ParallaxShape instances
const subscribers = new Set<() => void>();
let listening = false;
let ticking = false;

function startListening() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      subscribers.forEach((fn) => fn());
      ticking = false;
    });
  }, { passive: true });
}

interface ParallaxShapeProps {
  className: string;
  speed?: number;
}

export default function ParallaxShape({ className, speed = -0.15 }: ParallaxShapeProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startListening();

    const update = () => {
      if (ref.current) {
        ref.current.style.transform = `translateY(${window.scrollY * speed}px)`;
      }
    };

    subscribers.add(update);
    return () => { subscribers.delete(update); };
  }, [speed]);

  return <div ref={ref} className={className} style={{ transition: "transform 0.4s cubic-bezier(0.2, 0, 0, 1)" }} />;
}
