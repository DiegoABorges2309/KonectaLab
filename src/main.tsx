import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import LandingPage from './paginas/landingPage/landingPage'
import InicioSesion from './paginas/inicioSesion/inicioSesion'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <InicioSesion />
  </StrictMode>,
)
