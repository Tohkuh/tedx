import About from './components/About.jsx'
import Announcements from './components/Announcements.jsx'
import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Faq from './components/Faq.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import SponsorsPartners from './components/SponsorsPartners.jsx'
import Speakers from './components/Speakers.jsx'
import Talks from './components/Talks.jsx'
import Theme from './components/Theme.jsx'
import Tickets from './components/Tickets.jsx'
import ToghuBand from './components/ToghuBand.jsx'
import { Navigate, Route, Routes } from 'react-router-dom'
import SponsorsPage from './components/SponsorsPage.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={(
        <main className="page-shell w-full">
          <Navbar />
          <ToghuBand />
          <Hero />
          <Announcements />
          <About />
          <Theme />
          <Speakers />
          <Experience />
          <ToghuBand variant="blue" />
          <Talks />
          <SponsorsPartners />
          <Tickets />
          <Faq />
          <Contact />
          <ToghuBand />
        </main>
      )} />
      <Route path="/sponsors" element={<SponsorsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
