import { useEffect, useRef } from "react";

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    let x = 0, y = 0;
    const positions: { x: number; y: number }[] = Array.from({ length: 8 }, () => ({ x: 0, y: 0 }));

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (ref.current) {
        ref.current.style.transform = `translate(${x - 150}px, ${y - 150}px)`;
      }
    };

    const loop = () => {
      positions.unshift({ x, y });
      positions.pop();
      trailRefs.current.forEach((el, i) => {
        if (el) {
          const p = positions[i];
          el.style.transform = `translate(${p.x - 6}px, ${p.y - 6}px)`;
          el.style.opacity = String((1 - i / positions.length) * 0.6);
        }
      });
      requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div
        ref={ref}
        className="pointer-events-none fixed left-0 top-0 z-50 h-[300px] w-[300px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.3 340 / 0.18), transparent 60%)",
          mixBlendMode: "screen",
        }}
      />
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) trailRefs.current[i] = el;
          }}
          className="pointer-events-none fixed left-0 top-0 z-50 h-3 w-3 rounded-full"
          style={{
            background: "oklch(0.85 0.25 340)",
            boxShadow: "0 0 12px oklch(0.78 0.3 340 / 0.8)",
          }}
        />
      ))}
    </>
  );
}
