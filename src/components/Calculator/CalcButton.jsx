import { motion } from 'framer-motion'

const VARIANTS = {
  default:  'bg-baldi-yellow text-baldi-black',
  operator: 'bg-white text-baldi-black',
  equals:   'bg-baldi-green text-white',
  clear:    'bg-baldi-red text-white',
}

export default function CalcButton({ label, onClick, variant = 'default' }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`font-pixel text-lg rounded-full border-4 border-baldi-black shadow-lg aspect-square flex items-center justify-center ${VARIANTS[variant] ?? VARIANTS.default}`}
    >
      {label}
    </motion.button>
  )
}
