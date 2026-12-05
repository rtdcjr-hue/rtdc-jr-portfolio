import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { About } from './components/About'
import { CircuitBackground } from './components/CircuitBackground'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { FloatingActions } from './components/FloatingActions'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { ScrollProgress } from './components/motion/ScrollProgress'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { Skills } from './components/Skills'

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <CircuitBackground />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </MotionConfig>
    </LazyMotion>
  )
}
