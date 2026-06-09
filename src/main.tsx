import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './containers/App'
import './css/app.scss'

const root = document.getElementById('app')!
createRoot(root).render(<App />)
