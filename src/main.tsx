import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import '../docs/design/amis-tokens.css'
import './styles.css'
import './profile-theme.css'
import './report.css'
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
