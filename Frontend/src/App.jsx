import { useState } from 'react'
import { Route, Routes } from 'react-router'
import HomePage from './pages/Homepage'
import PloblemsPage from './pages/ProblemsPage'


function App() {
  const [count, setCount] = useState(0)

  return (
   <>
     <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/ploblems' element={<PloblemsPage />} />
    </Routes>
   </>
  )
}

export default App
