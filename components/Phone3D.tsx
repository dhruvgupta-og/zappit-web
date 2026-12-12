"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PhoneScreen } from "./PhoneScreen";

// Layers stacked behind the front face to give the phone real thickness.
const DEPTH = [4, 8, 12, 16, 20];

export function Phone3D() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // Critically damped, so the phone follows the pointer without bouncing.
  const spring = { stiffness: 160, damping: 26 };
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-30, 2]), spring);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [14, -2]), spring);
  // Soft sheen that slides across the glass as the phone turns.
  const glareX = useTransform(mx, [-0.5, 0.5], [80, 10]);
  const glare = useMotionTemplate`linear-gradient(115deg, transparent ${glareX}%, rgba(255,255,255,0.08) calc(${glareX}% + 8%), transparent calc(${glareX}% + 22%))`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      className="absolute inset-0 flex items-center justify-center [perspective:1400px]"
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <div className="origin-center scale-[0.64] sm:scale-[0.76] lg:scale-[0.86]">
        <motion.div style={{ rotateX, rotateY, rotateZ: -4 }} className="relative [transform-style:preserve-3d]">
          {/* Thickness */}
          {DEPTH.map((z) => (
            <div
              key={z}
              className="absolute inset-0 rounded-[48px] bg-deep ring-1 ring-white/5"
              style={{ transform: `translateZ(-${z}px)` }}
            />
          ))}
          {/* Contact shadow */}
          <div
            className="absolute inset-x-6 -bottom-6 h-16 rounded-full bg-black/40 blur-2xl"
            style={{ transform: "translateZ(-40px)" }}
          />

          {/* Front face: 48 outer radius, 12 padding, 36 screen radius */}
          <div className="relative rounded-[48px] bg-surface p-3 ring-1 ring-line-strong">
            <PhoneScreen />
            <motion.div className="pointer-events-none absolute inset-3 rounded-[36px]" style={{ backgroundImage: glare }} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
