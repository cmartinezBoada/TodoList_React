import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode> {/* Used just in  development, to check key errors in map(), to double mount the useEffect, etc */} 
    <App />
  </StrictMode>,
)
