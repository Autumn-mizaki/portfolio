import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'motion/react'
import './App.css'
import AmbientBackground from './components/AmbientBackground'
import NavBar from './components/NavBar'
import PageTransition from './components/PageTransition'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Playground from './components/Playground'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

function App() {
  const location = useLocation()

  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackground />
      <NavBar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><Hero /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
          <Route path="/playground" element={<PageTransition><Playground /></PageTransition>} />
          <Route path="/testimonials" element={<PageTransition><Testimonials /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  )
}

export default App
