import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import './globals.css'

// Ensure dark mode is active
document.documentElement.classList.add('dark')

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)