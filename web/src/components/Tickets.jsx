import { reckotTicketsUrl } from '../data/content.js'

const standardBenefits = [
  'Full event access',
  'Lunch and coffee breaks',
  'TEDx merchandise',
  'Virtual certificate of attendance',
]

const ticketOptions = [
  {
    name: 'Student',
    price: '3,000 FCFA',
    benefits: standardBenefits,
  },
  {
    name: 'Regular',
    price: '5,000 FCFA',
    benefits: [...standardBenefits, 'Priority seating'],
  },
  {
    name: 'VIP',
    price: '10,000 FCFA',
    benefits: [...standardBenefits, 'Priority seating', 'TEDx premium package', 'Physical certificate of attendance'],
  },
]

function Tickets() {
  return (
    <section className="tickets-section" id="tickets">
      <h2 className="tickets-title">Tickets</h2>
      <p className="tickets-intro">Join us for TEDxUniversity of Bamenda 2027: Beyond the Applause, on Saturday 3rd April in Bamenda. The venue will be announced once confirmed. Choose your ticket option and complete your purchase securely on Reckot.</p>
      <div className="ticket-grid">
        {ticketOptions.map(({ name, price, benefits }) => (
          <article className="ticket-card" key={name}>
            <h3 className="ticket-name">{name}</h3>
            <p className="ticket-price">{price}</p>
            <ul className="ticket-benefits">
              {benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
            </ul>
            <a className="btn btn-primary" href={reckotTicketsUrl}>Choose {name}</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Tickets
