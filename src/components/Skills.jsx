import BackHome from './BackHome'

function Skills() {
  const skills = ['JavaScript', 'React', 'HTML/CSS', 'Networking', 'AutoCAD', 'Excel', 'Java']

  return (
    <section>
      <BackHome />
      <p className="eyebrow">03. skills</p>
      <h2>Tools & technologies</h2>

      <div className="skill-tags">
        {skills.map((s) => (
          <span className="skill-tag" key={s}>{s}</span>
        ))}
      </div>
    </section>
  )
}

export default Skills