import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }) =>
  `px-4 py-3 text-xs font-pixel border-4 border-baldi-yellow rounded-lg transition-colors ${
    isActive
      ? 'bg-baldi-yellow text-baldi-black'
      : 'bg-baldi-black text-baldi-yellow hover:bg-baldi-yellow hover:text-baldi-black'
  }`

export default function Navbar() {
  return (
    <nav className="flex gap-3 justify-center p-4 bg-baldi-black border-b-4 border-baldi-yellow">
      <NavLink to="/quiz" className={linkClass}>QUIZ</NavLink>
      <NavLink to="/showcase" className={linkClass}>SHOWCASE</NavLink>
      <NavLink to="/calculator" className={linkClass}>CALCULATOR</NavLink>
    </nav>
  )
}
