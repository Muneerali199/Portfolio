"use client";
import { motion } from "framer-motion";

// Opacity only, so fixed backgrounds and the 3D canvas keep working.
export default function SubPagesTemplate({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1, ease: "easeOut" }}
      className="w-full flex flex-col items-center justify-center"
    >
      {children}
    </motion.div>
  );
}
