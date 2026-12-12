"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Check, ChefHat, House, Motorbike } from "lucide-react";

// A road that zig-zags across the full width of the page, top to bottom.
// As you scroll, the scooter rides it and stays near the middle of the screen:
// kitchen at the top of the page, your door at the bottom.

const BEND_EVERY = 900; // px of page height per swing across

type Road = { d: string; start: { x: number; y: number }; end: { x: number; y: number } };

function buildRoad(w: number, h: number, vh: number): Road {
  // Phones get a narrow lane along the right edge that starts below the first screen,
  // so the rider never sits on the hero buttons or runs through paragraphs.
  const narrow = w < 768;
  const leftX = narrow ? w - 40 : w * 0.07;
  const rightX = narrow ? w - 16 : w * 0.93;
  const startX = narrow ? rightX : w * 0.5;
  const top = narrow ? vh * 0.95 : Math.min(vh * 0.55, h * 0.2);
  const bottom = h - 70;
  const bends = Math.max(3, Math.round((bottom - top) / BEND_EVERY));
  const step = (bottom - top) / bends;
  let x = startX;
  let d = `M ${x} ${top}`;
  for (let i = 0; i < bends; i++) {
    const y0 = top + step * i;
    const y1 = y0 + step;
    const nx = i === bends - 1 ? startX : i % 2 === 0 ? (narrow ? leftX : rightX) : narrow ? rightX : leftX;
    d += ` C ${x} ${y0 + step * 0.5}, ${nx} ${y1 - step * 0.5}, ${nx} ${y1}`;
    x = nx;
  }
  return { d, start: { x: startX, y: top }, end: { x: startX, y: bottom } };
}

export function ScrollDelivery() {
  const boxRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const riderRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  // Samples of [page y, length along road], to find where the rider should be for a scroll position.
  const table = useRef<{ y: number[]; len: number[]; total: number }>({ y: [], len: [], total: 0 });

  const [size, setSize] = useState({ w: 0, h: 0, vh: 0 });
  const [delivered, setDelivered] = useState(false);

  const { scrollY } = useScroll();
  const targetLen = useMotionValue(0);
  const len = useSpring(targetLen, { stiffness: 90, damping: 20, mass: 0.5 });
  const trail = useMotionValue(0);

  // Track the page size (this layer covers the whole page wrapper).
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setSize({ w: e.contentRect.width, h: e.contentRect.height, vh: window.innerHeight }),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const road = useMemo(() => (size.w && size.h ? buildRoad(size.w, size.h, size.vh) : null), [size]);

  const lengthForScroll = (sy: number) => {
    const { y, len: l, total } = table.current;
    if (!y.length) return 0;
    // Rider sits around mid-screen, drifting lower as you near the end so it reaches the door at full scroll.
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const p = Math.min(1, sy / maxScroll);
    const target = sy + vh * (0.55 + 0.4 * p);
    if (target <= y[0]) return 0;
    if (target >= y[y.length - 1]) return total;
    let lo = 0;
    let hi = y.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (y[mid] < target) lo = mid;
      else hi = mid;
    }
    const t = (target - y[lo]) / (y[hi] - y[lo] || 1);
    return l[lo] + (l[hi] - l[lo]) * t;
  };

  const placeRider = (at: number) => {
    const path = pathRef.current;
    const rider = riderRef.current;
    const total = table.current.total;
    if (!path || !rider || !total) return;
    const a = Math.min(Math.max(at, 0), total);
    const pt = path.getPointAtLength(a);
    const ahead = path.getPointAtLength(Math.min(a + 6, total));
    const behind = path.getPointAtLength(Math.max(a - 6, 0));
    const dx = ahead.x - behind.x;
    const dy = ahead.y - behind.y;
    // Lean into the bend and face the direction of travel.
    const angle = (Math.atan2(dy, Math.abs(dx)) * 180) / Math.PI; // 0 = sideways, 90 = straight down
    const lean = dx >= 0 ? -(90 - angle) * 0.25 : (90 - angle) * 0.25;
    rider.style.transform = `translate(${pt.x}px, ${pt.y}px) translate(-50%, -50%) rotate(${lean}deg)`;
    if (iconRef.current) iconRef.current.style.transform = dx < -0.5 ? "scaleX(-1)" : "none";
    trail.set(a / total);
    setDelivered(a >= total - 2);
  };

  // Rebuild the lookup table when the road changes.
  useEffect(() => {
    const path = pathRef.current;
    if (!road || !path) return;
    const total = path.getTotalLength();
    const ys: number[] = [];
    const ls: number[] = [];
    const N = 800;
    for (let i = 0; i <= N; i++) {
      const l = (total * i) / N;
      ys.push(path.getPointAtLength(l).y);
      ls.push(l);
    }
    table.current = { y: ys, len: ls, total };
    const l = lengthForScroll(window.scrollY);
    targetLen.jump(l);
    len.jump(l);
    placeRider(l);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [road]);

  useMotionValueEvent(scrollY, "change", (sy) => targetLen.set(lengthForScroll(sy)));
  useMotionValueEvent(len, "change", placeRider);

  return (
    <div ref={boxRef} aria-hidden className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {road && (
        <>
          <svg width={size.w} height={size.h} className="absolute inset-0">
            {/* Dotted lane */}
            <path d={road.d} fill="none" stroke="rgba(238,240,245,0.18)" strokeWidth={3} strokeLinecap="round" strokeDasharray="1 12" />
            {/* Amber trail behind the rider */}
            <motion.path
              ref={pathRef}
              d={road.d}
              fill="none"
              stroke="#FFC107"
              strokeOpacity={0.9}
              strokeWidth={3}
              strokeLinecap="round"
              style={{ pathLength: trail }}
            />
          </svg>

          {/* Kitchen */}
          <span
            className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface text-secondary md:h-10 md:w-10"
            style={{ left: road.start.x, top: road.start.y }}
          >
            <ChefHat size={18} strokeWidth={1.5} />
          </span>
          {/* Door */}
          <span
            className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-colors duration-300 md:h-10 md:w-10 ${
              delivered ? "border-primary bg-primary text-background" : "border-line-strong bg-surface text-secondary"
            }`}
            style={{ left: road.end.x, top: road.end.y }}
          >
            <House size={18} strokeWidth={1.5} />
          </span>
          <AnimatePresence>
            {delivered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute flex -translate-x-[calc(100%-16px)] items-center gap-2 whitespace-nowrap rounded-lg md:-translate-x-1/2 border border-line-strong bg-surface px-3 py-2 text-sm text-foreground"
                style={{ left: road.end.x, top: road.end.y - 64 }}
              >
                <Check size={16} strokeWidth={1.5} className="text-primary" />
                Delivered
              </motion.div>
            )}
          </AnimatePresence>

          {/* Rider */}
          <div ref={riderRef} className="absolute left-0 top-0 will-change-transform">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-4 ring-background md:h-14 md:w-14">
              <span ref={iconRef} className="inline-flex">
                <Motorbike strokeWidth={1.75} className="h-5 w-5 md:h-6 md:w-6" />
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
