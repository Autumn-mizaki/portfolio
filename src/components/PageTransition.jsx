import { motion } from 'motion/react'
import { pageVariants, pageTransition } from './motionPresets'

// Wraps each routed page so AnimatePresence can fade/slide between them.
function PageTransition({ children }) {
  return (
    <motion.main
      className="page"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      {children}
    </motion.main>
  )
}

export default PageTransition
