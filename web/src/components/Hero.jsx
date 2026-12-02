import { reckotTicketsUrl } from '../data/content.js'

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-layout" id="top">
      <div className="hero-copy">
        <div className="event-meta">Saturday 03rd April 2027</div>
        <div className="event-meta">8:30 a.m. – 4:30 p.m. · Alliance Française Bamenda</div>
        <div className="hero-eyebrow">Our Theme.</div>
        <h1 className="hero-title font-display" id="hero-title">Beyond the <span className="gold-text">Applause</span></h1>
        <p className="hero-description">Redefining Growth Through Real Value, Quiet Consistency and Lasting Impact.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={reckotTicketsUrl}>Buy tickets</a>
        </div>
      </div>
      <div aria-hidden="true" className="hero-art"><div className="toghu-panel" /></div>
    </section>
  )
}

export default Hero