"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { ReactNode } from "react"

/** Fades and lifts content in as it scrolls into view. Renders plainly when the visitor prefers reduced motion. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}

/** Staggered list of cards: pass an index so each one enters a beat after the last. */
export function Stagger({ children, index, className }: { children: ReactNode; index: number; className?: string }) {
  return (
    <Reveal delay={Math.min(index, 6) * 0.07} className={className}>
      {children}
    </Reveal>
  )
}
