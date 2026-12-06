"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { EASE } from "./reveal";

export function SkillBar({
  name,
  icon,
  percent,
}: {
  name: string;
  icon: string;
  percent: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  return (
    <div className="skill-row" ref={ref}>
      <Image src={icon} alt="" aria-hidden="true" width={26} height={26} className="skill-row__icon" />
      <span className="skill-row__name">{name}</span>
      <div className="skill-row__track" aria-hidden="true">
        <motion.span
          className="skill-row__fill"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: Math.max(percent, 1) / 100 } : { scaleX: 0 }}
          transition={{ duration: reduce ? 0 : 1.1, ease: EASE, delay: 0.1 }}
          style={{ transformOrigin: "left center" }}
        />
      </div>
      <span className="skill-row__pct">{percent}%</span>
    </div>
  );
}
