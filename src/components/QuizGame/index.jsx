import { useState } from 'react'
import { motion } from 'framer-motion'
import BaldiReaction from './BaldiReaction'
import QuestionDisplay from './QuestionDisplay'
import AnswerButtons from './AnswerButtons'
import LivesDisplay from './LivesDisplay'
import DetentionScreen from './DetentionScreen'
import { generateQuestion, generateAnswers } from '../../utils/quizUtils'

function playSound(src) {
  new Audio(src).play().catch(() => {})
}

function makeQA() {
  const q = generateQuestion()
  return { question: q, answers: generateAnswers(q.answer) }
}

export default function QuizGame({ questionGenerator = makeQA }) {
  const [phase,      setPhase]      = useState('start')
  const [lives,      setLives]      = useState(3)
  const [score,      setScore]      = useState(0)
  const [baldiMood,  setBaldiMood]  = useState('idle')
  const [{ question, answers }, setQA] = useState(questionGenerator)

  function startGame() {
    setPhase('playing')
    setLives(3)
    setScore(0)
    setBaldiMood('idle')
    setQA(questionGenerator())
  }

  function handleAnswer(selected) {
    if (selected === question.answer) {
      setBaldiMood('happy')
      playSound('/sounds/baldi-happy.mp3')
      const next = score + 1
      setScore(next)
      if (next >= 10) {
        setPhase('escaped')
        return
      }
      setTimeout(() => {
        setBaldiMood('idle')
        setQA(questionGenerator())
      }, 700)
    } else {
      setBaldiMood('angry')
      playSound('/sounds/baldi-angry.mp3')
      const next = lives - 1
      setLives(next)
      if (next <= 0) {
        playSound('/sounds/ruler-slap.mp3')
        setBaldiMood('caught')
        setPhase('detention')
        setTimeout(() => {
          setPhase('start')
          setBaldiMood('idle')
        }, 2000)
        return
      }
      setTimeout(() => {
        setBaldiMood('idle')
        setQA(questionGenerator())
      }, 700)
    }
  }

  if (phase === 'detention') return <DetentionScreen />

  if (phase === 'start') return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
      <BaldiReaction mood="idle" />
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={startGame}
        className="mt-8 px-12 py-6 text-2xl font-pixel bg-baldi-yellow text-baldi-black rounded-2xl border-4 border-baldi-black"
      >
        PLAY!
      </motion.button>
    </div>
  )

  if (phase === 'escaped') return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
      <BaldiReaction mood="happy" />
      <h1 className="text-4xl font-pixel text-baldi-yellow text-center mt-4">YOU ESCAPED!</h1>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={startGame}
        className="mt-8 px-12 py-6 text-2xl font-pixel bg-baldi-yellow text-baldi-black rounded-2xl border-4 border-baldi-black"
      >
        PLAY AGAIN
      </motion.button>
    </div>
  )

  return (
    <div className="flex flex-col items-center min-h-[80vh] p-8 max-w-lg mx-auto">
      <LivesDisplay lives={lives} />
      <p className="font-pixel text-xs mt-2">SCORE: {score}/10</p>
      <BaldiReaction mood={baldiMood} />
      <QuestionDisplay question={question} />
      <AnswerButtons answers={answers} onAnswer={handleAnswer} disabled={baldiMood !== 'idle'} />
    </div>
  )
}
