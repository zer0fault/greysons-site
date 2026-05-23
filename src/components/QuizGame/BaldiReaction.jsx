import { motion } from 'framer-motion'

const SPRITES = {
  idle:   { src: '/sprites/baldi-idle.png',   alt: 'Baldi idle' },
  happy:  { src: '/sprites/baldi-happy.png',  alt: 'Baldi happy' },
  angry:  { src: '/sprites/baldi-angry.png',  alt: 'Baldi angry' },
  caught: { src: '/sprites/baldi-caught.png', alt: 'Baldi caught you' },
}

const ANIMATIONS = {
  idle:   {},
  happy:  { y: [0, -24, 0], transition: { duration: 0.4 } },
  angry:  { x: [-10, 10, -10, 10, 0], transition: { duration: 0.4 } },
  caught: {},
}

export default function BaldiReaction({ mood }) {
  const sprite = SPRITES[mood] ?? SPRITES.idle
  const anim   = ANIMATIONS[mood] ?? {}
  return (
    <motion.div animate={anim} className="flex justify-center my-4">
      <img
        src={sprite.src}
        alt={sprite.alt}
        className="h-48 md:h-64 object-contain"
      />
    </motion.div>
  )
}
