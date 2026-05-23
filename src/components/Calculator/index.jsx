import { motion } from 'framer-motion'
import CalcButton from './CalcButton'
import CalcDisplay from './CalcDisplay'
import { useCalculator } from './useCalculator'

const BUTTONS = [
  { label: '7', action: 'digit' }, { label: '8', action: 'digit' }, { label: '9', action: 'digit' }, { label: '÷', action: 'operator', variant: 'operator' },
  { label: '4', action: 'digit' }, { label: '5', action: 'digit' }, { label: '6', action: 'digit' }, { label: '×', action: 'operator', variant: 'operator' },
  { label: '1', action: 'digit' }, { label: '2', action: 'digit' }, { label: '3', action: 'digit' }, { label: '-', action: 'operator', variant: 'operator' },
  { label: 'C', action: 'clear',  variant: 'clear'    },
  { label: '0', action: 'digit' },
  { label: '=', action: 'equals', variant: 'equals'   },
  { label: '+', action: 'operator', variant: 'operator' },
]

export default function Calculator() {
  const { display, baldiNod, handleDigit, handleOperator, handleEquals, handleClear } = useCalculator()

  function onButton({ action, label }) {
    if (action === 'digit')    handleDigit(parseInt(label))
    if (action === 'operator') handleOperator(label)
    if (action === 'equals')   handleEquals()
    if (action === 'clear')    handleClear()
  }

  return (
    <div className="min-h-[80vh] bg-baldi-green relative flex items-start justify-center pt-8 pb-8">
      <div className="w-full max-w-sm mx-8 flex flex-col gap-4 bg-white/10 border-4 border-baldi-black rounded-2xl p-6 shadow-2xl">
        <CalcDisplay value={display} />
        <div className="grid grid-cols-4 gap-3">
          {BUTTONS.map((btn) => (
            <CalcButton
              key={btn.label}
              label={btn.label}
              variant={btn.variant ?? 'default'}
              onClick={() => onButton(btn)}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="fixed right-0 bottom-0 pointer-events-none"
        animate={baldiNod ? { rotate: [-5, 5, 0] } : { rotate: 0 }}
        transition={{ duration: 0.4 }}
      >
        <img src="/sprites/baldi-happy.png" alt="Baldi" className="h-64 w-auto" />
      </motion.div>
    </div>
  )
}
