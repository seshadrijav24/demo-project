import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './Header.jsx'
import Body from './Body.jsx'
import Parent from './Parent.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Body />
    <Parent/>
    
  </StrictMode>,
)
