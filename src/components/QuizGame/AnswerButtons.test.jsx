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
