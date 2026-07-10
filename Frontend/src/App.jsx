import { useState } from 'react'
import './App.css'
import Navbar from './components/nav_bar'
import Addproduct from './components/Addproduct'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Addproduct />
    </>
  )
}

export default App
