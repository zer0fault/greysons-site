import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import QuizGame from './components/QuizGame'
import Showcase from './components/Showcase'
import Calculator from './components/Calculator'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-baldi-black">
        <Navbar />
        <Routes>
          <Route path="/quiz"       element={<QuizGame />} />
          <Route path="/showcase"   element={<Showcase />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="*"           element={<Navigate to="/quiz" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
