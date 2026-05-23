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
