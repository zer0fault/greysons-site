import { render, screen } from '@testing-library/react'
import App from './App'

it('renders navbar with all three tabs', () => {
  render(<App />)
  expect(screen.getByText('QUIZ')).toBeInTheDocument()
  expect(screen.getByText('SHOWCASE')).toBeInTheDocument()
  expect(screen.getByText('CALCULATOR')).toBeInTheDocument()
})

it('defaults to quiz screen showing PLAY! button', () => {
  render(<App />)
  expect(screen.getByText('PLAY!')).toBeInTheDocument()
})
