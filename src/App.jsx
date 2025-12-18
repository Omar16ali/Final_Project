import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import ContactPage from './Pages/ContactPage/ContactPage'
import AboutPage from './Pages/AboutPage/AboutPage'
import Menu from './Pages/Menu/Menu'
import Cart from './Pages/Cart/Cart'
import SignUp from './components/SignUp/SignUp'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
    </Routes>
  )
}

export default App