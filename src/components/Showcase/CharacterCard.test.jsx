import { render, screen } from '@testing-library/react'
import CharacterCard from './CharacterCard'

it('renders character name and description', () => {
  render(<CharacterCard name="BALDI" desc="He chases you with a ruler!" sprite="/sprites/baldi-idle.png" />)
  expect(screen.getByText('BALDI')).toBeInTheDocument()
  expect(screen.getByText('He chases you with a ruler!')).toBeInTheDocument()
  expect(screen.getByAltText('BALDI')).toBeInTheDocument()
})
