import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Navbar from './Navbar'

it('renders three navigation links', () => {
  render(<MemoryRouter><Navbar /></MemoryRouter>)
  expect(screen.getByText('QUIZ')).toBeInTheDocument()
  expect(screen.getByText('SHOWCASE')).toBeInTheDocument()
  expect(screen.getByText('CALCULATOR')).toBeInTheDocument()
})

it('links point to the correct routes', () => {
  render(<MemoryRouter><Navbar /></MemoryRouter>)
  expect(screen.getByText('QUIZ').closest('a')).toHaveAttribute('href', '/quiz')
  expect(screen.getByText('SHOWCASE').closest('a')).toHaveAttribute('href', '/showcase')
  expect(screen.getByText('CALCULATOR').closest('a')).toHaveAttribute('href', '/calculator')
})
