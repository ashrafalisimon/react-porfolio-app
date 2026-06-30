import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <Routes>
      <Route index element={<App />} />
      <Route path='/' element={<App />} />
      <Route path="about" element={<div>About page</div>} />
    </Routes>
  </BrowserRouter>,

)
