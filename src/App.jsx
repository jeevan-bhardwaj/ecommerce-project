import { useState } from 'react'
import './App.css'
import Products from './components/Products'
import ProductDetails from './components/ProductDetails'
import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {

  return (
    <>
     <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="user/:id" element={<ProductDetails />} />
        </Routes>
      </BrowserRouter>
     </div>
    </>
  )
}

export default App
