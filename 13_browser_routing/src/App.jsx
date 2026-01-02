import React from 'react'
import Home from './pages/home'
import About from './pages/about'
import Contact from './pages/contact'
import NavBar from './pages/Nav-bar'
import { Routes,Route } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      
    </div>
  )
}

export default App
