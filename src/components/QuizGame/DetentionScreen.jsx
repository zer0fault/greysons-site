import { motion } from 'framer-motion'

export default function DetentionScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-baldi-red flex flex-col items-center justify-center z-50"
    >
      <img src="/sprites/baldi-caught.png" alt="Baldi caught you" className="h-48 mb-8" />
      <motion.h1
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: 2, duration: 0.4 }}
        className="text-5xl font-pixel text-white text-center"
      >
        DETENTION!
      </motion.h1>
    </motion.div>
  )
}
