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
