import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Nav from './components/nav.jsx'

import { BrowserRouter as Router, Routes, Route, Navigate, Link, useParams } from 'react-router-dom';


const nav_items = ['Game1','Game2','Game3'];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Nav nav_items={nav_items} />
      <Routes>
        <Route path="/" element={<Navigate to={nav_items[0]} replace />} />
        <Route path="/:id" element={
          nav_items.map((r)=><App key={r} instance={r} />)
        } />
      </Routes>
    </Router>
  </StrictMode>,
)
