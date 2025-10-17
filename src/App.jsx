import './App.css'
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './component/pages/Home'
import About from './component/pages/About'
import Privacy from './component/pages/Privacy';
import Terms from './component/pages/Terms';


function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Privacy' element={<Privacy />} />
        <Route path='/Terms' element={<Terms />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
