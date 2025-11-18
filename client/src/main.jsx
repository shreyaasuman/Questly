import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Host from './pages/Host'
import Join from './pages/Join'
import Lobby from './pages/Lobby'
import Game from './pages/Game'
import Signup from './pages/Signup'
import Login from './pages/Login'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/host' element={<Host />} />
      <Route path='/join' element={<Join />} />
      <Route path='/lobby/:code' element={<Lobby />} />
      <Route path='/game/:code' element={<Game />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/login' element={<Login />} />
    </Routes>
  </BrowserRouter>
)
