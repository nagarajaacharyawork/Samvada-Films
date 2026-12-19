import Nav from './components/Nav'
import Hero from './components/Hero'
import Services from './components/Services'
import Why from './components/Why'
import Work from './components/Work'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Why />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
