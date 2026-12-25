import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import LandingPage from './paginas/landingPage/landingPage'
import InicioSesion from './paginas/inicioSesion/inicioSesion'
import './index.css'
import LandingPage from './paginas/landingPage/landingPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/inicioSesion' element={<InicioSesion />} />
        <Route path='/registroUsuario' element={<InicioSesion inicioSesion={false} />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
