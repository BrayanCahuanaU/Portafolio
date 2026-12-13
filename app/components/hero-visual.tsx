"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export function HeroVisual() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "7%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, reduce ? 1.04 : 1.11]);

  return (
    <div ref={ref} className="hero__visual" aria-hidden="true">
      <motion.div className="hero__frame" style={{ y, scale }}>
        <Image
          src="/generated/hero-desk.jpg"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="hero__image"
        />
        <div className="hero__frame-shade" />
      </motion.div>

      <div className="hero__chip hero__chip--top">
        <span className="hero__chip-dot" />
        Egresado 2026-II · UCSM
      </div>
      <div className="hero__chip hero__chip--bottom">
        <span className="hero__chip-label">stack</span>
        Java · Python · React
      </div>
    </div>
  );
}
