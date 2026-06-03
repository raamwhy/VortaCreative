import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Partners from './components/Partners'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import VisionMission from './components/VisionMission'
import WhyChooseUs from './components/WhyChooseUs'

function App() {
  return (
    <div className="min-h-screen bg-brand-navy text-ink">
      <Navbar />
      <main>
        <Hero />
        <About />
        <VisionMission />
        <Portfolio />
        <Services />
        <WhyChooseUs />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
