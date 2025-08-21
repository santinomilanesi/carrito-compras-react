import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CaritoApp } from './CaritoApp'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <CaritoApp />
    </StrictMode>,
  </BrowserRouter>
)
