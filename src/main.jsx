import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import App from './App.jsx'
import './index.css'
import Home from './pages/Home.jsx'

createRoot(document.getElementById('root')).render(

  <BrowserRouter>
    <Routes>
      <Route element={<App />} >
        <Route path='/' element={<Home />} />
      </Route>
    </Routes>
  </BrowserRouter>,

)
