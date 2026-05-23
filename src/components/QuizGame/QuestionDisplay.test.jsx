import { render, screen } from '@testing-library/react'
import QuestionDisplay from './QuestionDisplay'

it('displays the question text', () => {
  render(<QuestionDisplay question={{ text: '4 + 3 = ?' }} />)
  expect(screen.getByText('4 + 3 = ?')).toBeInTheDocument()
})
