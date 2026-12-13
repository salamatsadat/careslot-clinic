import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './index.css'
import App from './App.jsx'
import { AppointmentProvider } from './context/AppointmentContext.jsx'

// HashRouter works on GitHub Pages without extra server settings
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <AppointmentProvider>
        <App />
      </AppointmentProvider>
    </HashRouter>
  </React.StrictMode>
)
