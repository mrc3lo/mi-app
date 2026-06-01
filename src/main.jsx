//Esto es para escribir estrictamente el codigo
import { StrictMode } from 'react'
//Permite enviar el códico al html (canal)
import { createRoot } from 'react-dom/client'
import './index.css'
//Desde un archivo react importo un componente
import App from './App.jsx'

//Vamos a crear una raiz para renderizar mi react
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
