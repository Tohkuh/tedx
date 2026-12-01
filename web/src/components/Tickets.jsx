import { reckotTicketsUrl } from '../data/content.js'

function Tickets() {
  return (
    <section className="tickets-section" id="tickets">
      <h2 className="tickets-title">Tickets</h2>
      <p className="tickets-intro">Choose your ticket and complete your purchase securely on Reckot.</p>
      <a className="btn btn-primary" href={reckotTicketsUrl}>Buy tickets on Reckot</a>
    </section>
  )
}

export default Tickets
