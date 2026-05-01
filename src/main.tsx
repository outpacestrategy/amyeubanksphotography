import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'
import App from './App.tsx'
import Boudoir from './pages/Boudoir.tsx'
import Wedding from './pages/Wedding.tsx'
import Investment from './pages/Investment.tsx'
import About from './pages/About.tsx'
import FAQ from './pages/FAQ.tsx'
import Contact from './pages/Contact.tsx'
import Layout from './components/Layout.tsx'

gsap.registerPlugin(ScrollTrigger)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/boudoir" element={<Boudoir />} />
          <Route path="/wedding" element={<Wedding />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
