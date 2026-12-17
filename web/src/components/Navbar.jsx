import { useState } from 'react'
import { reckotTicketsUrl } from '../data/content.js'

const links = [
  ['About', '#about'], ['Vision & aim', '#purpose'], ['Theme', '#theme'], ['Speakers', '#speakers'],
  ['Experience', '#experience'], ['Talks', '#talks'], ['Sponsors', '#sponsors'], ['Tickets', '#tickets'],
  ['FAQ', '#faq'], ['Contact', '#contact'],
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={closeMenu}>
        <img className="brand-logo" src="/logo-horizontal.svg" alt="TEDx University of Bamenda" />
        <span className="brand-tagline">x = independently organized TED event</span>
      </a>
      <button aria-controls="primary-navigation" aria-expanded={menuOpen} className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} type="button">
        {menuOpen ? 'Close' : 'Menu'}
      </button>
      <nav aria-label="Main navigation" className={`site-nav${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
        {links.map(([label, href]) => <a href={href} key={href} onClick={closeMenu}>{label}</a>)}
      </nav>
      <a className="btn btn-primary" href={reckotTicketsUrl} onClick={closeMenu}>Get tickets</a>
    </header>
  )
}

export default Navbar