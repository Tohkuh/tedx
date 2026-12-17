const talks = [
  {
    title: 'The danger of a single story',
    speaker: 'Chimamanda Ngozi Adichie',
    event: 'TEDGlobal 2009',
    url: 'https://www.ted.com/talks/chimamanda_ngozi_adichie_the_danger_of_a_single_story',
  },
  {
    title: 'The power of vulnerability',
    speaker: 'Brené Brown',
    event: 'TEDxHouston',
    url: 'https://www.ted.com/talks/brene_brown_the_power_of_vulnerability',
  },
  {
    title: 'How great leaders inspire action',
    speaker: 'Simon Sinek',
    event: 'TEDxPuget Sound',
    url: 'https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action',
  },
]

function Talks() {
  return (
    <section className="talks-section" id="talks">
      <p className="section-kicker">Ideas that stay with you</p>
      <h2 className="section-title">Talks worth watching</h2>
      <p className="section-intro">Explore a few widely watched TED and TEDx talks while you get ready for our event.</p>
      <div className="talks-grid">
        {talks.map(({ title, speaker, event, url }) => (
          <article className="talk-card" key={title}>
            <p className="talk-event">{event}</p>
            <h3>{title}</h3>
            <p className="talk-speaker">{speaker}</p>
            <a href={url} rel="noreferrer" target="_blank">Watch the talk <span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Talks
