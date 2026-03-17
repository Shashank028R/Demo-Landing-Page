"use client"; // This tells Next.js this component uses browser features (like scrolling)

import { motion } from "framer-motion";

export default function ScrollReveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} // Start invisible and 30px lower
      whileInView={{ opacity: 1, y: 0 }} // Animate to fully visible and original position
      viewport={{ once: true, margin: "-100px" }} // Trigger slightly before it hits the screen, and only do it once
      transition={{ duration: 0.6, delay: delay, ease: "easeOut" }} // Smooth timing
    >
      {children}
    </motion.div>
  );
}