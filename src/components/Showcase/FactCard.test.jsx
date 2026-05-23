import { render, screen } from '@testing-library/react'
import FactCard from './FactCard'

it('renders fact icon and text', () => {
  render(<FactCard icon="📓" text="There are 7 notebooks to collect!" />)
  expect(screen.getByText('📓')).toBeInTheDocument()
  expect(screen.getByText('There are 7 notebooks to collect!')).toBeInTheDocument()
})
