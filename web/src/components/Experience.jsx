const experiences = [
  ['Talks', 'A curated series of TED-style talks that challenge assumptions and transform thoughtful ideas into conversations worth continuing.'],
  ['Performances', 'Creative performances will be announced soon.'],
  ['Conversations', 'Networking and community conversations will be announced soon.'],
]

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <p className="section-kicker">One day. Many perspectives.</p>
      <h2 className="section-title gold-text">The experience</h2>
      <p className="section-intro">A gathering for curious minds, bold ideas and meaningful connections.</p>
      <div className="experience-grid">
        {experiences.map(([title, description]) => (
          <article className="experience-card" key={title}><strong>{title}</strong><span>{description}</span></article>
        ))}
      </div>
    </section>
  )
}

export default Experience