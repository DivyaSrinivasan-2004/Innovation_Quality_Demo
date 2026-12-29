import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  distance?: number
  direction?: 'left' | 'right' | 'up'
  type?: 'image'
}

export default function Reveal({
  children, className, delay = 0, duration = 1, distance = 35,
  direction = 'up', type,
}: RevealProps) {
  const reduced = useReducedMotion()
  const x = direction === 'up' ? 0 : direction === 'left' ? -distance : distance
  return (
    <motion.div
      className={className}
      initial={reduced ? false : {
        opacity: 0, x, y: direction === 'up' ? distance : 0,
        scale: type === 'image' ? 0.98 : 1,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ delay, duration, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
