import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import { Route, Routes } from 'react-router-dom'
import TravelExpenseForm from './pages/TravelExpenseForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
          <Route path="/" element={<TravelExpenseForm />} />
          <Route path="/travel" element={<TravelExpenseForm />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
    </>
  )
}

export default App
