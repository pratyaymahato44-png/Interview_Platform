import { Navigate, Route, Routes } from 'react-router'
import HomePage from "./pages/HomePage.jsx"
import PloblemsPage from './pages/ProblemsPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import { useUser } from '@clerk/react'
import ProblemPage from './pages/ProblemPage.jsx'


function App() {

  const { isSignedIn, isLoaded } = useUser()

  if(!isLoaded) return null
  return (
   <>
     <Routes>
      <Route path='/' element={!isSignedIn ? <HomePage /> : <Navigate to={"/dashboard"} />} />
      <Route path='/dashboard' element={isSignedIn ? <DashboardPage /> : <Navigate to={"/"} />} />
      <Route path='/ploblems' element={<PloblemsPage />} />
      <Route path='/problem/:id' element={isSignedIn? <ProblemPage/> : <Navigate to={"/"} />} />
    </Routes>
   </>
  )
}

export default App
