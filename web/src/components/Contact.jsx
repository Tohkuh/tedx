import { Link } from 'react-router-dom'
import { socialLinks } from '../data/content.js'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-details">
        <h2 className="section-title">Contact</h2>
        <a href="mailto:tedxuniversityofbamenda@gmail.com">tedxuniversityofbamenda@gmail.com</a>
        <span>+237 675 583 503 · +237 679 443 906</span>
        <nav className="social-links" aria-label="TEDxUniversity of Bamenda social media">
          {socialLinks.map(([label, url]) => (
            <a href={url} key={label} rel="noreferrer" target="_blank">{label}</a>
          ))}
        </nav>
      </div>
      <div className="license-copy">This independent TEDx event is operated under license from TED.</div>
      <nav className="footer-links" aria-label="Additional pages">
        <Link to="/sponsors">Sponsors</Link>
      </nav>
    </section>
  )
}

export default Contact