import { Link } from 'react-router-dom'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-details">
        <h2 className="section-title">Contact</h2>
        <span>Contact details will be announced soon.</span>
      </div>
      <div className="license-copy">This independent TEDx event is operated under license from TED.</div>
      <nav className="footer-links" aria-label="Additional pages">
        <Link to="/sponsors">Sponsors</Link>
      </nav>
    </section>
  )
}

export default Contact