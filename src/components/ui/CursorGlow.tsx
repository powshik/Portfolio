"use client";

import { useEffect, useRef } from "react";

/**
 * A soft glowing dot that follows the cursor with spring-like lag,
 * plus a tighter core dot. Disabled entirely on touch devices.
 */
export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const glowPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const move = (e: PointerEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };
    window.addEventListener("pointermove", move);

    let raf: number;
    const tick = () => {
      glowPos.current.x += (target.current.x - glowPos.current.x) * 0.12;
      glowPos.current.y += (target.current.y - glowPos.current.y) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPos.current.x}px, ${glowPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-16 w-16 rounded-full opacity-[0.15] blur-xl"
        style={{
          background:
            "radial-gradient(circle, var(--signal-blue), var(--signal-violet))",
        }}
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--signal-cyan)]"
      />
    </div>
  );
}
