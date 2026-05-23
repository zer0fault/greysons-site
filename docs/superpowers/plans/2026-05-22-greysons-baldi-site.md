# Greyson's Baldi Site — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a locally-hosted Baldi's Basics themed website for Greyson (age 6) with a math quiz game, character showcase, and calculator.

**Architecture:** Single-page React app (Vite) with React Router v6 for three tab sections. No backend — runs locally via `npm run dev`. All assets (sprites/sounds) live in `public/` and are referenced by absolute paths so the user can drop files in without touching code.

**Tech Stack:** Vite 5, React 18, React Router v6, Tailwind CSS v3, Framer Motion v11, Vitest + React Testing Library

---

## File Map

```
Greysons_Site/
├── public/
│   ├── sprites/         ← drop .png files here (filenames listed in Task 1)
│   └── sounds/          ← drop .mp3 files here (filenames listed in Task 1)
├── src/
│   ├── test/setup.js
│   ├── utils/quizUtils.js + quizUtils.test.js
│   ├── components/
│   │   ├── Navbar.jsx + Navbar.test.jsx
│   │   ├── QuizGame/
│   │   │   ├── index.jsx + index.test.jsx
│   │   │   ├── BaldiReaction.jsx + .test.jsx
│   │   │   ├── QuestionDisplay.jsx + .test.jsx
│   │   │   ├── AnswerButtons.jsx + .test.jsx
│   │   │   ├── LivesDisplay.jsx + .test.jsx
│   │   │   └── DetentionScreen.jsx + .test.jsx
│   │   ├── Showcase/
│   │   │   ├── index.jsx + index.test.jsx
│   │   │   ├── showcaseData.js
│   │   │   ├── CharacterCard.jsx + .test.jsx
│   │   │   ├── FactCard.jsx + .test.jsx
│   │   │   └── YoutubeEmbed.jsx + .test.jsx
│   │   └── Calculator/
│   │       ├── index.jsx + index.test.jsx
│   │       ├── useCalculator.js + useCalculator.test.js
│   │       ├── CalcDisplay.jsx + .test.jsx
│   │       └── CalcButton.jsx + .test.jsx
│   ├── App.jsx + App.test.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── tailwind.config.js
```

---

## Task 1: Project Setup & Configuration

**Files:**
- Create: `vite.config.js`, `tailwind.config.js`, `index.html`, `src/index.css`, `src/main.jsx`, `src/test/setup.js`
- Modify: `package.json` (add test script + devDependencies)

- [ ] **Step 1: Initialize Vite project and install all dependencies**

Run from `C:\Users\austi\Documents\Dev\Greysons_Site`:

```bash
npm create vite@latest . -- --template react
npm install react-router-dom framer-motion
npm install -D tailwindcss postcss autoprefixer vitest @vitest/coverage-v8 @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
npx tailwindcss init -p
```

Expected: `node_modules/` created, no errors.

- [ ] **Step 2: Update `vite.config.js` with Vitest config**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
})
```

- [ ] **Step 3: Update `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        baldi: {
          yellow: '#FFD700',
          black: '#1a1a1a',
          green: '#2D6A4F',
          red: '#CC0000',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 4: Update `index.html` with Google Font**

Replace the existing `index.html` with:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />
    <title>Greyson's Baldi Site</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 5: Write `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: 'Press Start 2P', monospace;
  background-color: #1a1a1a;
  color: #FFD700;
  margin: 0;
}
```

- [ ] **Step 6: Write `src/main.jsx`**

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

- [ ] **Step 7: Write `src/test/setup.js`**

```js
import '@testing-library/jest-dom'

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
})

global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
```

- [ ] **Step 8: Add test script to `package.json`**

In the `"scripts"` section, add:

```json
"test": "vitest",
"test:run": "vitest run"
```

- [ ] **Step 9: Create asset directories**

```bash
mkdir -p public/sprites public/sounds
```

**Asset filenames the user must place in `public/sprites/`:**
- `baldi-idle.png` — Baldi standing neutral
- `baldi-happy.png` — Baldi smiling
- `baldi-angry.png` — Baldi angry
- `baldi-caught.png` — Baldi catching player
- `principal.png`, `bully.png`, `playtime.png`, `1st-prize.png`, `arts-crafters.png`

**Asset filenames the user must place in `public/sounds/`:**
- `baldi-happy.mp3` — happy voice line
- `baldi-angry.mp3` — angry voice line
- `ruler-slap.mp3` — ruler slap / detention sound

Source: https://www.spriters-resource.com and https://sounds.spriters-resource.com (search "Baldi's Basics")

- [ ] **Step 10: Write a stub `src/App.jsx` so the dev server runs**

```jsx
export default function App() {
  return <div>Loading...</div>
}
```

- [ ] **Step 11: Verify dev server starts**

```bash
npm run dev
```

Expected: `Local: http://localhost:5173/` with no errors in terminal.

- [ ] **Step 12: Verify test runner works**

```bash
npm run test:run
```

Expected: `No test files found` or `0 tests passed` — no errors.

- [ ] **Step 13: Git init and first commit**

```bash
git init
git add .
git commit -m "chore: project setup — Vite+React+Tailwind+Vitest"
```

---

## Task 2: Quiz Utilities

**Files:**
- Create: `src/utils/quizUtils.js`
- Create: `src/utils/quizUtils.test.js`

- [ ] **Step 1: Write failing tests**

```js
// src/utils/quizUtils.test.js
import { describe, it, expect } from 'vitest'
import { generateQuestion, generateAnswers } from './quizUtils'

describe('generateQuestion', () => {
  it('returns an object with a, b, op, answer, text', () => {
    const q = generateQuestion()
    expect(q).toHaveProperty('a')
    expect(q).toHaveProperty('b')
    expect(q).toHaveProperty('op')
    expect(q).toHaveProperty('answer')
    expect(q).toHaveProperty('text')
  })

  it('operator is + or -', () => {
    for (let i = 0; i < 50; i++) {
      expect(['+', '-']).toContain(generateQuestion().op)
    }
  })

  it('answer is correct', () => {
    for (let i = 0; i < 100; i++) {
      const q = generateQuestion()
      if (q.op === '+') expect(q.answer).toBe(q.a + q.b)
      if (q.op === '-') expect(q.answer).toBe(q.a - q.b)
    }
  })

  it('subtraction never produces a negative result', () => {
    for (let i = 0; i < 200; i++) {
      const q = generateQuestion()
      if (q.op === '-') expect(q.answer).toBeGreaterThanOrEqual(0)
    }
  })

  it('operands are between 1 and 10', () => {
    for (let i = 0; i < 50; i++) {
      const q = generateQuestion()
      expect(q.a).toBeGreaterThanOrEqual(1)
      expect(q.a).toBeLessThanOrEqual(10)
      expect(q.b).toBeGreaterThanOrEqual(1)
      expect(q.b).toBeLessThanOrEqual(10)
    }
  })

  it('text is formatted correctly', () => {
    const q = generateQuestion()
    expect(q.text).toBe(`${q.a} ${q.op} ${q.b} = ?`)
  })
})

describe('generateAnswers', () => {
  it('returns exactly 4 answers', () => {
    expect(generateAnswers(7)).toHaveLength(4)
  })

  it('includes the correct answer', () => {
    for (let i = 0; i < 20; i++) {
      expect(generateAnswers(i)).toContain(i)
    }
  })

  it('returns no duplicates', () => {
    for (let i = 0; i < 20; i++) {
      const answers = generateAnswers(5)
      expect(new Set(answers).size).toBe(4)
    }
  })

  it('all answers are non-negative', () => {
    for (let i = 0; i < 21; i++) {
      generateAnswers(i).forEach(a => expect(a).toBeGreaterThanOrEqual(0))
    }
  })
})
```

- [ ] **Step 2: Run tests to confirm they fail**

```bash
npm run test:run
```

Expected: FAIL — `Cannot find module './quizUtils'`

- [ ] **Step 3: Write `src/utils/quizUtils.js`**

```js
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function generateQuestion() {
  const ops = ['+', '-']
  const op = ops[Math.floor(Math.random() * ops.length)]
  let a = Math.floor(Math.random() * 10) + 1
  let b = Math.floor(Math.random() * 10) + 1
  if (op === '-' && b > a) [a, b] = [b, a]
  const answer = op === '+' ? a + b : a - b
  return { a, b, op, answer, text: `${a} ${op} ${b} = ?` }
}

export function generateAnswers(correctAnswer) {
  const pool = new Set()
  for (let offset = 1; offset <= 6; offset++) {
    pool.add(correctAnswer + offset)
    if (correctAnswer - offset >= 0) pool.add(correctAnswer - offset)
  }
  const distractors = shuffle([...pool]).slice(0, 3)
  return shuffle([correctAnswer, ...distractors])
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npm run test:run
```

Expected: `12 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/utils/
git commit -m "feat: add quiz question and answer generation utilities"
```

---

## Task 3: Navbar

**Files:**
- Create: `src/components/Navbar.jsx`
- Create: `src/components/Navbar.test.jsx`

- [ ] **Step 1: Write failing test**

```jsx
// src/components/Navbar.test.jsx
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Navbar from './Navbar'

it('renders three navigation links', () => {
  render(<MemoryRouter><Navbar /></MemoryRouter>)
  expect(screen.getByText('QUIZ')).toBeInTheDocument()
  expect(screen.getByText('SHOWCASE')).toBeInTheDocument()
  expect(screen.getByText('CALCULATOR')).toBeInTheDocument()
})

it('links point to the correct routes', () => {
  render(<MemoryRouter><Navbar /></MemoryRouter>)
  expect(screen.getByText('QUIZ').closest('a')).toHaveAttribute('href', '/quiz')
  expect(screen.getByText('SHOWCASE').closest('a')).toHaveAttribute('href', '/showcase')
  expect(screen.getByText('CALCULATOR').closest('a')).toHaveAttribute('href', '/calculator')
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — `Cannot find module './Navbar'`

- [ ] **Step 3: Write `src/components/Navbar.jsx`**

```jsx
import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `px-4 py-3 text-xs font-pixel border-4 border-baldi-yellow rounded-lg transition-colors ${
    isActive
      ? 'bg-baldi-yellow text-baldi-black'
      : 'text-baldi-yellow hover:bg-baldi-yellow hover:text-baldi-black'
  }`

export default function Navbar() {
  return (
    <nav className="flex gap-3 justify-center p-4 bg-baldi-black border-b-4 border-baldi-yellow">
      <NavLink to="/quiz" className={linkClass}>QUIZ</NavLink>
      <NavLink to="/showcase" className={linkClass}>SHOWCASE</NavLink>
      <NavLink to="/calculator" className={linkClass}>CALCULATOR</NavLink>
    </nav>
  )
}
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `14 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/Navbar.jsx src/components/Navbar.test.jsx
git commit -m "feat: add navbar with quiz/showcase/calculator tabs"
```

---

## Task 4: Quiz Display Components (LivesDisplay + QuestionDisplay)

**Files:**
- Create: `src/components/QuizGame/LivesDisplay.jsx` + `.test.jsx`
- Create: `src/components/QuizGame/QuestionDisplay.jsx` + `.test.jsx`

- [ ] **Step 1: Write failing tests**

```jsx
// src/components/QuizGame/LivesDisplay.test.jsx
import { render, screen } from '@testing-library/react'
import LivesDisplay from './LivesDisplay'

it('renders aria label with lives count', () => {
  render(<LivesDisplay lives={3} />)
  expect(screen.getByLabelText('3 lives remaining')).toBeInTheDocument()
})

it('renders aria label with reduced lives', () => {
  render(<LivesDisplay lives={1} />)
  expect(screen.getByLabelText('1 lives remaining')).toBeInTheDocument()
})
```

```jsx
// src/components/QuizGame/QuestionDisplay.test.jsx
import { render, screen } from '@testing-library/react'
import QuestionDisplay from './QuestionDisplay'

it('displays the question text', () => {
  render(<QuestionDisplay question={{ text: '4 + 3 = ?' }} />)
  expect(screen.getByText('4 + 3 = ?')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — modules not found.

- [ ] **Step 3: Write `src/components/QuizGame/LivesDisplay.jsx`**

```jsx
export default function LivesDisplay({ lives }) {
  return (
    <div className="flex gap-2 justify-center" aria-label={`${lives} lives remaining`}>
      {Array.from({ length: 3 }, (_, i) => (
        <span key={i} className={`text-3xl ${i < lives ? 'opacity-100' : 'opacity-20'}`}>
          ❤️
        </span>
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Write `src/components/QuizGame/QuestionDisplay.jsx`**

```jsx
export default function QuestionDisplay({ question }) {
  return (
    <div className="text-center my-6">
      <p className="text-4xl md:text-5xl font-pixel text-baldi-yellow tracking-widest">
        {question.text}
      </p>
    </div>
  )
}
```

- [ ] **Step 5: Run to confirm pass**

```bash
npm run test:run
```

Expected: `17 tests passed`

- [ ] **Step 6: Commit**

```bash
git add src/components/QuizGame/LivesDisplay.jsx src/components/QuizGame/LivesDisplay.test.jsx src/components/QuizGame/QuestionDisplay.jsx src/components/QuizGame/QuestionDisplay.test.jsx
git commit -m "feat: add quiz LivesDisplay and QuestionDisplay components"
```

---

## Task 5: AnswerButtons

**Files:**
- Create: `src/components/QuizGame/AnswerButtons.jsx` + `.test.jsx`

- [ ] **Step 1: Write failing tests**

```jsx
// src/components/QuizGame/AnswerButtons.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import AnswerButtons from './AnswerButtons'

it('renders four answer buttons', () => {
  render(<AnswerButtons answers={[1, 2, 3, 4]} onAnswer={() => {}} />)
  expect(screen.getAllByRole('button')).toHaveLength(4)
})

it('calls onAnswer with the correct value when clicked', async () => {
  const onAnswer = vi.fn()
  render(<AnswerButtons answers={[1, 2, 3, 4]} onAnswer={onAnswer} />)
  await userEvent.click(screen.getByText('3'))
  expect(onAnswer).toHaveBeenCalledWith(3)
})

it('does not call onAnswer when disabled', async () => {
  const onAnswer = vi.fn()
  render(<AnswerButtons answers={[1, 2, 3, 4]} onAnswer={onAnswer} disabled />)
  await userEvent.click(screen.getByText('3'))
  expect(onAnswer).not.toHaveBeenCalled()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — `Cannot find module './AnswerButtons'`

- [ ] **Step 3: Write `src/components/QuizGame/AnswerButtons.jsx`**

```jsx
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
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `20 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/QuizGame/AnswerButtons.jsx src/components/QuizGame/AnswerButtons.test.jsx
git commit -m "feat: add quiz AnswerButtons component"
```

---

## Task 6: BaldiReaction

**Files:**
- Create: `src/components/QuizGame/BaldiReaction.jsx` + `.test.jsx`

- [ ] **Step 1: Write failing tests**

```jsx
// src/components/QuizGame/BaldiReaction.test.jsx
import { render, screen } from '@testing-library/react'
import BaldiReaction from './BaldiReaction'

it.each([
  ['idle',   'Baldi idle'],
  ['happy',  'Baldi happy'],
  ['angry',  'Baldi angry'],
  ['caught', 'Baldi caught you'],
])('shows correct alt text for mood "%s"', (mood, expectedAlt) => {
  render(<BaldiReaction mood={mood} />)
  expect(screen.getByAltText(expectedAlt)).toBeInTheDocument()
})

it('falls back to idle for unknown mood', () => {
  render(<BaldiReaction mood="unknown" />)
  expect(screen.getByAltText('Baldi idle')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — module not found.

- [ ] **Step 3: Write `src/components/QuizGame/BaldiReaction.jsx`**

```jsx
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
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `25 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/QuizGame/BaldiReaction.jsx src/components/QuizGame/BaldiReaction.test.jsx
git commit -m "feat: add BaldiReaction component with mood-based sprite and animation"
```

---

## Task 7: DetentionScreen

**Files:**
- Create: `src/components/QuizGame/DetentionScreen.jsx` + `.test.jsx`

- [ ] **Step 1: Write failing test**

```jsx
// src/components/QuizGame/DetentionScreen.test.jsx
import { render, screen } from '@testing-library/react'
import DetentionScreen from './DetentionScreen'

it('displays DETENTION! text', () => {
  render(<DetentionScreen />)
  expect(screen.getByText('DETENTION!')).toBeInTheDocument()
})

it('shows the caught sprite', () => {
  render(<DetentionScreen />)
  expect(screen.getByAltText('Baldi caught you')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — module not found.

- [ ] **Step 3: Write `src/components/QuizGame/DetentionScreen.jsx`**

```jsx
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
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `27 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/QuizGame/DetentionScreen.jsx src/components/QuizGame/DetentionScreen.test.jsx
git commit -m "feat: add DetentionScreen overlay component"
```

---

## Task 8: QuizGame Orchestrator

**Files:**
- Create: `src/components/QuizGame/index.jsx`
- Create: `src/components/QuizGame/index.test.jsx`

- [ ] **Step 1: Write failing tests**

```jsx
// src/components/QuizGame/index.test.jsx
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, beforeEach } from 'vitest'
import QuizGame from './index'

beforeEach(() => {
  global.Audio = vi.fn(() => ({ play: vi.fn().mockResolvedValue(undefined) }))
})

const fixedGen = () => ({
  question: { a: 1, b: 1, op: '+', answer: 2, text: '1 + 1 = ?' },
  answers:  [2, 5, 8, 11],
})

it('shows PLAY! button on start screen', () => {
  render(<QuizGame />)
  expect(screen.getByText('PLAY!')).toBeInTheDocument()
})

it('shows 4 answer buttons after clicking PLAY!', async () => {
  render(<QuizGame questionGenerator={fixedGen} />)
  await userEvent.click(screen.getByText('PLAY!'))
  expect(screen.getAllByRole('button')).toHaveLength(4)
})

it('shows 3 hearts after starting', async () => {
  render(<QuizGame questionGenerator={fixedGen} />)
  await userEvent.click(screen.getByText('PLAY!'))
  expect(screen.getByLabelText('3 lives remaining')).toBeInTheDocument()
})

it('decreases lives on wrong answer', async () => {
  render(<QuizGame questionGenerator={fixedGen} />)
  await userEvent.click(screen.getByText('PLAY!'))
  await userEvent.click(screen.getByText('5'))
  await waitFor(() =>
    expect(screen.getByLabelText('2 lives remaining')).toBeInTheDocument()
  )
})

it('shows DETENTION! after 3 wrong answers', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  render(<QuizGame questionGenerator={fixedGen} />)
  await userEvent.click(screen.getByText('PLAY!'))
  await userEvent.click(screen.getByText('5'))
  await vi.advanceTimersByTimeAsync(800)
  await userEvent.click(screen.getByText('5'))
  await vi.advanceTimersByTimeAsync(800)
  await userEvent.click(screen.getByText('5'))
  await waitFor(() => expect(screen.getByText('DETENTION!')).toBeInTheDocument())
  vi.useRealTimers()
})

it('shows YOU ESCAPED! after accepting 10 correct answers', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  render(<QuizGame questionGenerator={fixedGen} />)
  await userEvent.click(screen.getByText('PLAY!'))
  for (let i = 0; i < 10; i++) {
    await userEvent.click(screen.getByText('2'))
    await vi.advanceTimersByTimeAsync(800)
  }
  await waitFor(() => expect(screen.getByText('YOU ESCAPED!')).toBeInTheDocument())
  vi.useRealTimers()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — module not found.

- [ ] **Step 3: Write `src/components/QuizGame/index.jsx`**

```jsx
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
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `33 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/QuizGame/
git commit -m "feat: add QuizGame with full state machine (start/playing/detention/escaped)"
```

---

## Task 9: Showcase Components

**Files:**
- Create: `src/components/Showcase/showcaseData.js`
- Create: `src/components/Showcase/CharacterCard.jsx` + `.test.jsx`
- Create: `src/components/Showcase/FactCard.jsx` + `.test.jsx`
- Create: `src/components/Showcase/YoutubeEmbed.jsx` + `.test.jsx`

- [ ] **Step 1: Write `src/components/Showcase/showcaseData.js`**

No test needed — pure data.

```js
export const CHARACTERS = [
  { id: 'baldi',        name: 'BALDI',           desc: 'He chases you with a ruler!',             sprite: '/sprites/baldi-idle.png' },
  { id: 'principal',    name: 'PRINCIPAL',        desc: 'He sends you to detention!',              sprite: '/sprites/principal.png' },
  { id: 'bully',        name: "IT'S A BULLY",     desc: 'He blocks hallways and steals items!',    sprite: '/sprites/bully.png' },
  { id: 'playtime',     name: 'PLAYTIME',         desc: 'She makes you jump rope with her!',       sprite: '/sprites/playtime.png' },
  { id: '1st-prize',    name: '1ST PRIZE',        desc: 'He zooms around and pushes you!',         sprite: '/sprites/1st-prize.png' },
  { id: 'arts-crafters',name: 'ARTS AND CRAFTERS',desc: 'She gets mad when you have notebooks!',   sprite: '/sprites/arts-crafters.png' },
]

export const FACTS = [
  { id: 1, icon: '📓', text: 'There are 7 notebooks to collect!' },
  { id: 2, icon: '🚪', text: 'Baldi hears every door you open!' },
  { id: 3, icon: '👤', text: 'The game was made in just 2 weeks!' },
  { id: 4, icon: '📏', text: "Baldi's ruler gets faster each wrong answer!" },
  { id: 5, icon: '🏆', text: 'The game has a secret ending!' },
]

export const SONG_URL = 'https://www.youtube.com/embed/weZKm1kTrpc'
```

- [ ] **Step 2: Write failing component tests**

```jsx
// src/components/Showcase/CharacterCard.test.jsx
import { render, screen } from '@testing-library/react'
import CharacterCard from './CharacterCard'

it('renders character name and description', () => {
  render(<CharacterCard name="BALDI" desc="He chases you with a ruler!" sprite="/sprites/baldi-idle.png" />)
  expect(screen.getByText('BALDI')).toBeInTheDocument()
  expect(screen.getByText('He chases you with a ruler!')).toBeInTheDocument()
  expect(screen.getByAltText('BALDI')).toBeInTheDocument()
})
```

```jsx
// src/components/Showcase/FactCard.test.jsx
import { render, screen } from '@testing-library/react'
import FactCard from './FactCard'

it('renders fact icon and text', () => {
  render(<FactCard icon="📓" text="There are 7 notebooks to collect!" />)
  expect(screen.getByText('📓')).toBeInTheDocument()
  expect(screen.getByText('There are 7 notebooks to collect!')).toBeInTheDocument()
})
```

```jsx
// src/components/Showcase/YoutubeEmbed.test.jsx
import { render, screen } from '@testing-library/react'
import YoutubeEmbed from './YoutubeEmbed'

it('renders an iframe with the provided src', () => {
  render(<YoutubeEmbed src="https://www.youtube.com/embed/abc123" />)
  expect(screen.getByTitle("Baldi's Song")).toBeInTheDocument()
})
```

- [ ] **Step 3: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — modules not found.

- [ ] **Step 4: Write `src/components/Showcase/CharacterCard.jsx`**

```jsx
export default function CharacterCard({ name, desc, sprite }) {
  return (
    <div className="flex flex-col items-center bg-baldi-black border-4 border-baldi-yellow rounded-2xl p-6 gap-3">
      <img src={sprite} alt={name} className="h-32 object-contain" />
      <h3 className="font-pixel text-sm text-baldi-yellow text-center">{name}</h3>
      <p className="font-pixel text-xs text-white text-center leading-relaxed">{desc}</p>
    </div>
  )
}
```

- [ ] **Step 5: Write `src/components/Showcase/FactCard.jsx`**

```jsx
export default function FactCard({ icon, text }) {
  return (
    <div className="flex items-center gap-6 bg-baldi-black border-4 border-baldi-yellow rounded-2xl p-6">
      <span className="text-5xl">{icon}</span>
      <p className="font-pixel text-sm text-white leading-relaxed">{text}</p>
    </div>
  )
}
```

- [ ] **Step 6: Write `src/components/Showcase/YoutubeEmbed.jsx`**

```jsx
export default function YoutubeEmbed({ src }) {
  return (
    <div className="flex flex-col items-center gap-4">
      <h3 className="font-pixel text-lg text-baldi-yellow text-center">PLAY BALDI'S SONG!</h3>
      <div className="w-full max-w-2xl aspect-video rounded-xl overflow-hidden border-4 border-baldi-yellow">
        <iframe
          src={src}
          title="Baldi's Song"
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}
```

- [ ] **Step 7: Run to confirm pass**

```bash
npm run test:run
```

Expected: `38 tests passed`

- [ ] **Step 8: Commit**

```bash
git add src/components/Showcase/
git commit -m "feat: add Showcase data, CharacterCard, FactCard, YoutubeEmbed components"
```

---

## Task 10: Showcase Layout

**Files:**
- Create: `src/components/Showcase/index.jsx`
- Create: `src/components/Showcase/index.test.jsx`

- [ ] **Step 1: Write failing test**

```jsx
// src/components/Showcase/index.test.jsx
import { render, screen } from '@testing-library/react'
import Showcase from './index'

it('renders all 6 character names', () => {
  render(<Showcase />)
  expect(screen.getByText('BALDI')).toBeInTheDocument()
  expect(screen.getByText('PRINCIPAL')).toBeInTheDocument()
  expect(screen.getByText("IT'S A BULLY")).toBeInTheDocument()
  expect(screen.getByText('PLAYTIME')).toBeInTheDocument()
  expect(screen.getByText('1ST PRIZE')).toBeInTheDocument()
  expect(screen.getByText('ARTS AND CRAFTERS')).toBeInTheDocument()
})

it('renders all 5 fun facts', () => {
  render(<Showcase />)
  expect(screen.getByText('There are 7 notebooks to collect!')).toBeInTheDocument()
  expect(screen.getByText('The game has a secret ending!')).toBeInTheDocument()
})

it("renders the Baldi's Song section", () => {
  render(<Showcase />)
  expect(screen.getByText("PLAY BALDI'S SONG!")).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — module not found.

- [ ] **Step 3: Write `src/components/Showcase/index.jsx`**

```jsx
import CharacterCard from './CharacterCard'
import FactCard from './FactCard'
import YoutubeEmbed from './YoutubeEmbed'
import { CHARACTERS, FACTS, SONG_URL } from './showcaseData'

export default function Showcase() {
  return (
    <div className="max-w-4xl mx-auto p-8 flex flex-col gap-16">
      <section>
        <h2 className="font-pixel text-xl text-baldi-yellow text-center mb-8">CHARACTERS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {CHARACTERS.map(c => (
            <CharacterCard key={c.id} name={c.name} desc={c.desc} sprite={c.sprite} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-pixel text-xl text-baldi-yellow text-center mb-8">FUN FACTS</h2>
        <div className="flex flex-col gap-4">
          {FACTS.map(f => (
            <FactCard key={f.id} icon={f.icon} text={f.text} />
          ))}
        </div>
      </section>

      <section>
        <YoutubeEmbed src={SONG_URL} />
      </section>
    </div>
  )
}
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `41 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/Showcase/index.jsx src/components/Showcase/index.test.jsx
git commit -m "feat: add Showcase page with character gallery, fun facts, and song embed"
```

---

## Task 11: Calculator Components (CalcButton + CalcDisplay)

**Files:**
- Create: `src/components/Calculator/CalcButton.jsx` + `.test.jsx`
- Create: `src/components/Calculator/CalcDisplay.jsx` + `.test.jsx`

- [ ] **Step 1: Write failing tests**

```jsx
// src/components/Calculator/CalcButton.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import CalcButton from './CalcButton'

it('renders the label', () => {
  render(<CalcButton label="7" onClick={() => {}} />)
  expect(screen.getByText('7')).toBeInTheDocument()
})

it('calls onClick when clicked', async () => {
  const onClick = vi.fn()
  render(<CalcButton label="+" onClick={onClick} />)
  await userEvent.click(screen.getByText('+'))
  expect(onClick).toHaveBeenCalledOnce()
})
```

```jsx
// src/components/Calculator/CalcDisplay.test.jsx
import { render, screen } from '@testing-library/react'
import CalcDisplay from './CalcDisplay'

it('renders the display value', () => {
  render(<CalcDisplay value="5 + 3" />)
  expect(screen.getByText('5 + 3')).toBeInTheDocument()
})

it('renders "0" when value is empty', () => {
  render(<CalcDisplay value="" />)
  expect(screen.getByText('0')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — modules not found.

- [ ] **Step 3: Write `src/components/Calculator/CalcButton.jsx`**

```jsx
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
```

- [ ] **Step 4: Write `src/components/Calculator/CalcDisplay.jsx`**

```jsx
export default function CalcDisplay({ value }) {
  return (
    <div className="w-full bg-black/50 rounded-xl p-4 border-4 border-baldi-yellow min-h-[70px] flex items-center justify-end">
      <span className="font-pixel text-xl text-white break-all text-right">
        {value || '0'}
      </span>
    </div>
  )
}
```

- [ ] **Step 5: Run to confirm pass**

```bash
npm run test:run
```

Expected: `45 tests passed`

- [ ] **Step 6: Commit**

```bash
git add src/components/Calculator/CalcButton.jsx src/components/Calculator/CalcButton.test.jsx src/components/Calculator/CalcDisplay.jsx src/components/Calculator/CalcDisplay.test.jsx
git commit -m "feat: add CalcButton and CalcDisplay components"
```

---

## Task 12: Calculator Logic (useCalculator hook)

**Files:**
- Create: `src/components/Calculator/useCalculator.js`
- Create: `src/components/Calculator/useCalculator.test.js`

- [ ] **Step 1: Write failing tests**

```js
// src/components/Calculator/useCalculator.test.js
import { renderHook, act } from '@testing-library/react'
import { useCalculator } from './useCalculator'

it('starts with display "0"', () => {
  const { result } = renderHook(() => useCalculator())
  expect(result.current.display).toBe('0')
})

it('builds display as digits are entered', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleDigit(3))
  expect(result.current.display).toBe('53')
})

it('replaces leading zero when typing first digit', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(7))
  expect(result.current.display).toBe('7')
})

it('evaluates simple addition', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('5 + 3 = 8')
})

it('evaluates chained operations left-to-right', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleOperator('-'))
  act(() => result.current.handleDigit(2))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('5 + 3 - 2 = 6')
})

it('evaluates subtraction', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(9))
  act(() => result.current.handleOperator('-'))
  act(() => result.current.handleDigit(4))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('9 - 4 = 5')
})

it('evaluates multiplication', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleOperator('×'))
  act(() => result.current.handleDigit(4))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('3 × 4 = 12')
})

it('evaluates division', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(8))
  act(() => result.current.handleOperator('÷'))
  act(() => result.current.handleDigit(4))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('8 ÷ 4 = 2')
})

it('shows ERR on division by zero', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('÷'))
  act(() => result.current.handleDigit(0))
  act(() => result.current.handleEquals())
  expect(result.current.display).toContain('ERR')
})

it('clears all state', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleClear())
  expect(result.current.display).toBe('0')
})

it('starts fresh expression after equals then new digit', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleEquals())
  act(() => result.current.handleDigit(2))
  expect(result.current.display).toBe('2')
})

it('chains result into next expression via operator after equals', () => {
  const { result } = renderHook(() => useCalculator())
  act(() => result.current.handleDigit(5))
  act(() => result.current.handleOperator('+'))
  act(() => result.current.handleDigit(3))
  act(() => result.current.handleEquals())
  act(() => result.current.handleOperator('×'))
  act(() => result.current.handleDigit(2))
  act(() => result.current.handleEquals())
  expect(result.current.display).toBe('8 × 2 = 16')
})

it('returns nod flag false by default', () => {
  const { result } = renderHook(() => useCalculator())
  expect(result.current.baldiNod).toBe(false)
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — module not found.

- [ ] **Step 3: Write `src/components/Calculator/useCalculator.js`**

```js
import { useState } from 'react'

function evalOp(a, op, b) {
  switch (op) {
    case '+': return a + b
    case '-': return a - b
    case '×': return a * b
    case '÷': return b !== 0 ? parseFloat((a / b).toFixed(4)) : 'ERR'
    default:  return b
  }
}

export function useCalculator() {
  const [currentInput,    setCurrentInput]    = useState('0')
  const [expression,      setExpression]      = useState('')
  const [firstOperand,    setFirstOperand]    = useState(null)
  const [operator,        setOperator]        = useState(null)
  const [justCalculated,  setJustCalculated]  = useState(false)
  const [baldiNod,        setBaldiNod]        = useState(false)

  function handleDigit(digit) {
    if (justCalculated) {
      setCurrentInput(String(digit))
      setExpression('')
      setFirstOperand(null)
      setOperator(null)
      setJustCalculated(false)
    } else {
      setCurrentInput(prev => prev === '0' ? String(digit) : prev + digit)
    }
  }

  function handleOperator(op) {
    const num = parseFloat(currentInput) || 0
    const newFirst =
      firstOperand !== null && operator !== null
        ? evalOp(firstOperand, operator, num)
        : num
    const baseExpr = justCalculated ? '' : expression
    setFirstOperand(newFirst)
    setOperator(op)
    setExpression(baseExpr + currentInput + ' ' + op + ' ')
    setCurrentInput('0')
    setJustCalculated(false)
  }

  function handleEquals() {
    if (operator === null) return
    const num = parseFloat(currentInput) || 0
    const res = evalOp(firstOperand, operator, num)
    const resStr =
      typeof res === 'number'
        ? Number.isInteger(res) ? String(res) : res.toFixed(2)
        : res
    setExpression(expression + currentInput + ' = ')
    setCurrentInput(resStr)
    setFirstOperand(null)
    setOperator(null)
    setJustCalculated(true)
    setBaldiNod(true)
    setTimeout(() => setBaldiNod(false), 600)
  }

  function handleClear() {
    setCurrentInput('0')
    setExpression('')
    setFirstOperand(null)
    setOperator(null)
    setJustCalculated(false)
    setBaldiNod(false)
  }

  return {
    display: expression + currentInput,
    baldiNod,
    handleDigit,
    handleOperator,
    handleEquals,
    handleClear,
  }
}
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `58 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/Calculator/useCalculator.js src/components/Calculator/useCalculator.test.js
git commit -m "feat: add useCalculator hook with chained operations and nod trigger"
```

---

## Task 13: Calculator Layout

**Files:**
- Create: `src/components/Calculator/index.jsx`
- Create: `src/components/Calculator/index.test.jsx`

- [ ] **Step 1: Write failing test**

```jsx
// src/components/Calculator/index.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Calculator from './index'

it('renders digit buttons 0-9', () => {
  render(<Calculator />)
  for (let d = 0; d <= 9; d++) {
    expect(screen.getByText(String(d))).toBeInTheDocument()
  }
})

it('renders operator buttons', () => {
  render(<Calculator />)
  expect(screen.getByText('+')).toBeInTheDocument()
  expect(screen.getByText('-')).toBeInTheDocument()
  expect(screen.getByText('×')).toBeInTheDocument()
  expect(screen.getByText('÷')).toBeInTheDocument()
  expect(screen.getByText('=')).toBeInTheDocument()
})

it('renders Baldi sprite', () => {
  render(<Calculator />)
  expect(screen.getByAltText('Baldi')).toBeInTheDocument()
})

it('shows result after button interaction', async () => {
  render(<Calculator />)
  await userEvent.click(screen.getByText('5'))
  await userEvent.click(screen.getByText('+'))
  await userEvent.click(screen.getByText('3'))
  await userEvent.click(screen.getByText('='))
  expect(screen.getByText('5 + 3 = 8')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — module not found.

- [ ] **Step 3: Write `src/components/Calculator/index.jsx`**

```jsx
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
```

- [ ] **Step 4: Run to confirm pass**

```bash
npm run test:run
```

Expected: `62 tests passed`

- [ ] **Step 5: Commit**

```bash
git add src/components/Calculator/
git commit -m "feat: add Calculator page with chalkboard layout and Baldi peek"
```

---

## Task 14: App Routing + Final Integration

**Files:**
- Modify: `src/App.jsx` (replace stub)
- Create: `src/App.test.jsx`

- [ ] **Step 1: Write failing tests**

```jsx
// src/App.test.jsx
import { render, screen } from '@testing-library/react'
import App from './App'

it('renders navbar with all three tabs', () => {
  render(<App />)
  expect(screen.getByText('QUIZ')).toBeInTheDocument()
  expect(screen.getByText('SHOWCASE')).toBeInTheDocument()
  expect(screen.getByText('CALCULATOR')).toBeInTheDocument()
})

it('defaults to quiz screen showing PLAY! button', () => {
  render(<App />)
  expect(screen.getByText('PLAY!')).toBeInTheDocument()
})
```

- [ ] **Step 2: Run to confirm fail**

```bash
npm run test:run
```

Expected: FAIL — App still renders stub `<div>Loading...</div>`

- [ ] **Step 3: Replace `src/App.jsx`**

```jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import QuizGame from './components/QuizGame'
import Showcase from './components/Showcase'
import Calculator from './components/Calculator'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-baldi-black">
        <Navbar />
        <Routes>
          <Route path="/quiz"       element={<QuizGame />} />
          <Route path="/showcase"   element={<Showcase />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="*"           element={<Navigate to="/quiz" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
```

- [ ] **Step 4: Run all tests to confirm full suite passes**

```bash
npm run test:run
```

Expected: `64 tests passed`, 0 failed.

- [ ] **Step 5: Smoke-test the app in the browser**

```bash
npm run dev
```

Open `http://localhost:5173`. Verify:
- Navbar shows QUIZ / SHOWCASE / CALCULATOR tabs
- QUIZ tab: PLAY! button, clicking shows question + 4 large answer buttons
- SHOWCASE tab: 6 character cards, 5 fact cards, YouTube embed
- CALCULATOR tab: chalkboard green background, 0-9 buttons + operators, Baldi peeking from right

Note: Sprites and sounds show as broken/silent until you drop files into `public/sprites/` and `public/sounds/` per the filenames in Task 1 Step 9.

- [ ] **Step 6: Final commit**

```bash
git add src/App.jsx src/App.test.jsx
git commit -m "feat: wire App routing — quiz/showcase/calculator with redirect from /"
```

---

## Self-Review Notes

Spec requirements verified against tasks above:

| Requirement | Task |
|---|---|
| Vite + React + Tailwind + Framer Motion + React Router | 1 |
| Yellow/black palette, chalkboard green, Press Start 2P | 1 |
| Quiz: addition/subtraction 1–10, non-negative subtraction | 2 |
| 4 large answer buttons, no keyboard required | 5 |
| 3 hearts / lives display | 4 |
| Correct: happy sprite + bounce animation + happy audio | 6, 8 |
| Wrong: angry sprite + shake animation + angry audio | 6, 8 |
| 3rd wrong: red screen, DETENTION!, ruler slap sound, 2s reset | 7, 8 |
| 10 correct: YOU ESCAPED! + PLAY AGAIN resets | 8 |
| Character gallery: 6 characters with sprite, name, desc | 9, 10 |
| Fun facts: 5 cards with icon + text | 9, 10 |
| YouTube embed with PLAY BALDI'S SONG! label | 9, 10 |
| Chalkboard-green calculator background | 13 |
| Baldi peeking from right side | 13 |
| Digits 0–9, +, −, ×, ÷, =, clear (red) | 11, 13 |
| Display shows equation as it builds | 11, 12 |
| Chained calculations | 12 |
| Baldi nod animation on = press | 12, 13 |
