import { motion } from 'framer-motion'

export default function AnswerButtons({ answers, onAnswer, disabled = false }) {
  return (
    <div className="grid grid-cols-2 gap-6 mt-6 w-full max-w-sm">
      {answers.map((answer) => (
        <motion.button
          key={answer}
          whileHover={!disabled ? { scale: 1.05 } : {}}
          whileTap={!disabled ? { scale: 0.95 } : {}}
          onClick={() => !disabled && onAnswer(answer)}
          disabled={disabled}
          className={`py-8 text-3xl font-pixel bg-baldi-yellow text-baldi-black rounded-2xl border-4 border-baldi-black shadow-lg ${
            disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          {answer}
        </motion.button>
      ))}
    </div>
  )
}
