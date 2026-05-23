import { render, screen } from '@testing-library/react'
import YoutubeEmbed from './YoutubeEmbed'

it('renders an iframe with the provided src', () => {
  render(<YoutubeEmbed src="https://www.youtube.com/embed/abc123" />)
  expect(screen.getByTitle("Baldi's Song")).toBeInTheDocument()
})
