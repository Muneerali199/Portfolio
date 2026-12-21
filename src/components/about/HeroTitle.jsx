"use client";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function HeroTitle() {
  return (
    <div className="absolute flex flex-col items-center text-center top-1/2 sm:top-[60%] left-1/2 -translate-y-1/2 -translate-x-1/2 w-full px-4">
      <motion.h1
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease }}
        className="font-bold text-5xl xs:text-6xl sm:text-7xl lg:text-9xl text-accent whitespace-nowrap"
      >
        Muneer Ali
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease }}
        className="font-light text-foreground text-base sm:text-lg mt-1"
      >
        AI &amp; Full-Stack Developer · Content Creator
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease }}
        className="text-muted text-xs sm:text-sm mt-2"
      >
        17.5K+ on Instagram · 93 followers on GitHub · Delhi, India
      </motion.p>
    </div>
  );
}
