import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { BalanceProvider } from './context/BalanceContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ToastProvider>
      <BalanceProvider>
        <App />
      </BalanceProvider>
    </ToastProvider>
  </React.StrictMode>,
)