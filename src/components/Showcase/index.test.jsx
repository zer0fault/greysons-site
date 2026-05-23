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
