import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import HomePage from './component/HomePage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddDonor from './component/AddDonor'
import ViewDonor from './component/ViewDonor'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/add" element={<AddDonor />} />
      <Route path="/view" element={<ViewDonor/>} />



      </Routes>
      
      
      </BrowserRouter>
    </>
  )
}

export default App
