import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ZodForm from './zodForm.jsx'
// import './index.css'
import App from './App.jsx'
import App2 from './App2.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ZodForm />
  </StrictMode>,
)
