import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Calculator from './index'

it('renders digit buttons 0-9', () => {
  render(<Calculator />)
  for (let d = 0; d <= 9; d++) {
    const elements = screen.getAllByText(String(d))
    expect(elements.length).toBeGreaterThan(0)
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
