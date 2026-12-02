import { reckotTicketsUrl } from '../data/content.js'

function Tickets() {
  return (
    <section className="tickets-section" id="tickets">
      <h2 className="tickets-title">Tickets</h2>
      <p className="tickets-intro">Join us at Alliance Française Bamenda on Saturday 3rd April 2027. Choose your ticket option and complete your purchase securely on Reckot.</p>
      <a className="btn btn-primary" href={reckotTicketsUrl}>Buy tickets on Reckot</a>
    </section>
  )
}

export default Tickets
