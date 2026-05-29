import { ThemeToggle } from './components/ThemeToggle'
import { Navbar } from './components/Navbar/Navbar'
import { Hero } from './components/Hero/Hero'
import { ProjectSection } from './components/Projects/ProjectSection'

function App() {
  return (
    <>
      <Navbar />
      <ThemeToggle />
      <Hero />
      <ProjectSection />
      <section id="contact" className="min-h-screen flex items-center justify-center">
        <p className="text-slate-900 dark:text-slate-100 text-xl">联系我区域（待实现）</p>
      </section>
    </>
  )
}

export default App
