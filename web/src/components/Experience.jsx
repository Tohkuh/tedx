const experiences = [
  ['Talks', 'A curated series of TED-style talks that challenge assumptions and transform thoughtful ideas into conversations worth continuing.'],
  ['Performances', 'Creative performances will be announced soon.'],
  ['Conversations', 'Networking and community conversations will be announced soon.'],
]

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <h2 className="section-title gold-text">The experience</h2>
      <div className="experience-grid">
        {experiences.map(([title, description]) => (
          <article className="experience-card" key={title}><strong>{title}</strong><span>{description}</span></article>
        ))}
      </div>
    </section>
  )
}

export default Experience