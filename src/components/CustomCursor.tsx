"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [hoveredInteractive, setHoveredInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest("[data-cursor]") as HTMLElement | null;
      if (labelEl) {
        setCursorLabel(labelEl.getAttribute("data-cursor"));
        setHoveredInteractive(true);
        return;
      }

      setCursorLabel(null);
      const interactive = target.closest("a, button, [role='button'], input, textarea, select");
      setHoveredInteractive(Boolean(interactive));
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden lg:block"
    >
      {/* Precision inner dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible && !cursorLabel ? 1 : 0,
          scale: hoveredInteractive ? 0.4 : 1,
        }}
        transition={{ duration: 0.18 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-gold"
      />

      {/* Outer champagne halo ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: cursorLabel ? 76 : hoveredInteractive ? 46 : 28,
          height: cursorLabel ? 76 : hoveredInteractive ? 46 : 28,
          backgroundColor: cursorLabel
            ? "rgba(198, 163, 106, 0.94)"
            : hoveredInteractive
            ? "rgba(198, 163, 106, 0.08)"
            : "rgba(198, 163, 106, 0)",
          borderColor: cursorLabel
            ? "rgba(198, 163, 106, 1)"
            : hoveredInteractive
            ? "rgba(198, 163, 106, 0.72)"
            : "rgba(198, 163, 106, 0.36)",
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {cursorLabel && (
          <span className="text-[9px] font-semibold tracking-[0.2em] text-void uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
}
