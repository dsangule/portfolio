"use client";

import { motion } from "motion/react";

/**
 * Scroll-into-view reveal. Defaults to a soft rise + fade.
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 26,
  blur = true,
  amount = 0.3,
  once = true,
  className = "",
  ...rest
}) {
  const MotionTag = motion[as] ?? motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, filter: blur ? "blur(8px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
