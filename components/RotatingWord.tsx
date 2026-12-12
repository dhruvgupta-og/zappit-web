"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const places = ["hostel room", "lab bench", "library desk", "lecture hall", "department"];

export function RotatingWord() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % places.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={places[i]}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block font-medium text-foreground"
        >
          {places[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
