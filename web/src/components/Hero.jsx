import { reckotTicketsUrl } from '../data/content.js'

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-layout" id="top">
      <div className="hero-copy">
        <p className="hero-eyebrow">TEDxUniversity of Bamenda presents</p>
        <h1 className="hero-title font-display" id="hero-title">Beyond the <span className="gold-text">Applause</span></h1>
        <p className="hero-description">Redefining Growth Through Real Value, Quiet Consistency and Lasting Impact.</p>
        <div className="hero-event-details">
          <div><span className="detail-label">Date</span><strong>Saturday, 3 April 2027</strong></div>
          <div><span className="detail-label">Location</span><strong>Bamenda, Cameroon</strong></div>
          <div><span className="detail-label">Time</span><strong>8:30 a.m. – 4:30 p.m.</strong></div>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href={reckotTicketsUrl}>Buy tickets</a>
          <a className="btn btn-secondary" href="#about">Discover the event</a>
        </div>
      </div>
      <div aria-hidden="true" className="hero-art">
        <div className="hero-art-orbit hero-art-orbit-one" />
        <div className="hero-art-orbit hero-art-orbit-two" />
        <div className="hero-art-mark"><span>TED</span><strong>x</strong></div>
        <p className="hero-art-caption">Ideas worth<br />spreading.</p>
        <span className="hero-art-index">BAMENDA · 2027</span>
      </div>
    </section>
  )
}

export default Hero