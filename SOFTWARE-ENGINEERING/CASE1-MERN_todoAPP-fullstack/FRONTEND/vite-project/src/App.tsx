import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="bg-white p-4 rounded-lg shadow-md black">
      <h1>To Do Task Application</h1>
    </div>

    <div className="hero">
      <img src={heroImg} alt="Hero" />
    </div>

    <div className=''></div>
      
      
    </>
  )
}

export default App
