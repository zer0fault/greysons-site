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
