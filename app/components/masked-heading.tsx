"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./reveal";

type MaskedLinesProps = {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  onView?: boolean;
};

export function MaskedLines({ lines, className, delay = 0.05, onView = false }: MaskedLinesProps) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.09,
        delayChildren: delay,
      },
    },
  };

  const line = {
    hidden: reduce ? { opacity: 0 } : { y: "115%" },
    show: {
      opacity: 1,
      y: "0%",
      transition: { duration: 0.95, ease: EASE },
    },
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      {...(onView
        ? { whileInView: "show", viewport: { once: true, margin: "-60px" } }
        : { animate: "show" })}
    >
      {lines.map((content, index) => (
        <span className="mask-line" key={index}>
          <motion.span className="mask-line__inner" variants={line}>
            {content}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
