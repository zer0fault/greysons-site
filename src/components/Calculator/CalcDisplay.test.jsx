import { render, screen } from '@testing-library/react'
import CalcDisplay from './CalcDisplay'

it('renders the display value', () => {
  render(<CalcDisplay value="5 + 3" />)
  expect(screen.getByText('5 + 3')).toBeInTheDocument()
})

it('renders "0" when value is empty', () => {
  render(<CalcDisplay value="" />)
  expect(screen.getByText('0')).toBeInTheDocument()
})
