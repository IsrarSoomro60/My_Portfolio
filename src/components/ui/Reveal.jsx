import { motion } from 'motion/react'

/**
 * Fades + lifts children into view once. Honors prefers-reduced-motion via
 * the app-level <MotionConfig reducedMotion="user">.
 */
export default function Reveal({ children, delay = 0, y = 18, className, as = 'div', ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Component>
  )
}
