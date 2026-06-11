"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Retraso opcional de entrada en segundos */
  delay?: number;
  /** Etiqueta del elemento renderizado (section por defecto) */
  as?: "section" | "div";
}

/**
 * Wrapper reutilizable que anima su contenido al entrar al viewport.
 * Animación: opacity 0→1, y 30→0, duration 0.6, una sola vez.
 */
export default function AnimatedSection({
  children,
  className,
  id,
  delay = 0,
  as = "section",
}: AnimatedSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const MotionTag = as === "div" ? motion.div : motion.section;

  return (
    <MotionTag
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </MotionTag>
  );
}
