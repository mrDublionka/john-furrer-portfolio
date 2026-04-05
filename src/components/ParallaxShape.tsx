"use client";

import { useEffect, useRef } from "react";

interface ParallaxShapeProps {
  className: string;
  speed?: number; // negative = moves up on scroll, positive = moves down
}

export default function ParallaxShape({ className, speed = -0.15 }: ParallaxShapeProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (ref.current) {
          const y = window.scrollY * speed;
          ref.current.style.transform = `translateY(${y}px)`;
        }
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return <div ref={ref} className={className} style={{ transition: "transform 0.4s cubic-bezier(0.2, 0, 0, 1)" }} />;
}
