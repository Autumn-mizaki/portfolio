import BackHome from './BackHome'


function Projects() {
  const projects = [
    {
      name: 'Project One',
      status: 'online',
      desc: 'Short description of this project goes here.',
    },
    {
      name: 'Project Two',
      status: 'online',
      desc: 'Short description of this project goes here.',
    },
    {
      name: 'Project Three',
      status: 'in progress',
      desc: 'Short description of this project goes here.',
    },
  ]

  return (
    <section>
        <BackHome />
      <p className="eyebrow">02. projects</p>
      <h2>Things I've built</h2>

      <div className="project-list">
        {projects.map((p) => (
          <div className="project-card" key={p.name}>
            <div className="project-header">
              <h3>{p.name}</h3>
              <span className={`status ${p.status === 'online' ? 'status-on' : 'status-progress'}`}>
                ● {p.status}
              </span>
            </div>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects