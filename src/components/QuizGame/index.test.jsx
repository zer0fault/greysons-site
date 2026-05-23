import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, beforeEach } from 'vitest'
import QuizGame from './index'

beforeEach(() => {
  global.Audio = vi.fn(function () {
    return { play: vi.fn().mockResolvedValue(undefined) }
  })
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

it('shows YOU ESCAPED! after 10 correct answers', async () => {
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
