"use client";

import { motion } from "framer-motion";

export function WeatherAnimationLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]">
      <motion.div
        className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-white/12 blur-3xl"
        animate={{ x: [0, 18, 0], y: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-sky-300/10 blur-3xl"
        animate={{ x: [0, -18, 0], y: [0, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
