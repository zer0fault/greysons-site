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
