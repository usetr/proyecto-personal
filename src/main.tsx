import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App"

//import { MyAwesomeApp } from './MyAwesomeApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
