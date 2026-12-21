"use client";
import { motion } from "framer-motion";
import clsx from "clsx";

const ease = [0.22, 1, 0.36, 1];

const ItemLayout = ({ children, className, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease }}
      viewport={{ once: true, amount: 0.15 }}
      className={clsx(
        "custom-bg p-6 sm:p-8 rounded-xl flex items-center justify-center space-y-8",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default ItemLayout;
