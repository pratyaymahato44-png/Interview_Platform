import { useState } from 'react'
import './App.css'
import { SignInButton } from '@clerk/react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>This is a Interview Platform app</h1>
      <SignInButton mode='modal'/>
    </>
  )
}

export default App
