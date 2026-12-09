import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import HomePage from './pages/Homepage.jsx'
import PloblemsPage from './pages/ProblemsPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import { useUser } from '@clerk/react'


function App() {

  const { isSignedIn, isLoaded } = useUser()

  if(!isLoaded) return null
  return (
   <>
     <Routes>
      <Route path='/' element={!isSignedIn ? <HomePage /> : <Navigate to={"/dashboard"} />} />
      <Route path='/dashboard' element={isSignedIn ? <DashboardPage /> : <Navigate to={"/"} />} />

      <Route path='/ploblems' element={<PloblemsPage />} />
    </Routes>
   </>
  )
}

export default App
