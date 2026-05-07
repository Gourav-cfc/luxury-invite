"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function FadeIn({ children, delay = 0 }: { children: ReactNode, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} // Start invisible and 40px down
      whileInView={{ opacity: 1, y: 0 }} // Animate to fully visible and original position
      viewport={{ once: true, margin: "-100px" }} // Trigger slightly before it hits the center of screen
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }} // Custom premium easing curve
    >
      {children}
    </motion.div>
  );
}