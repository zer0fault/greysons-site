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
