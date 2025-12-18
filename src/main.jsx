import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AboutUs from './pages/AboutUs/AboutUs.jsx'
import Game from './pages/Game/Game.jsx'
import RouteNotFound from './pages/RouteNotFound/RouteNotFound.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />}>
          <Route index element={<Game />}></Route>
          <Route path='/AboutUs' element={<AboutUs />}></Route>
          <Route path='*' element={<RouteNotFound />}></Route>{' '}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
