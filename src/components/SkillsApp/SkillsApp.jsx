import './SkillsApp.css'

const skills = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Backend y Bases de Datos",
    items: ["Java", "SQL", "MySQL"],
  },
  {
    title: "Herramientas",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const SkillsApp = () => {
  return (
    <section id="skills" className="skills">
      <h2>Habilidades</h2>
      <div className="skills-container">
        {skills.map((skill) => (
          <article key={skill.title} className="card">
            <h3>{skill.title}</h3>
            <ul>
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="skills-text">
        Actualmente continúo fortaleciendo mis conocimientos en desarrollo web,
        Java y bases de datos SQL.
      </p>
    </section>
  )
}

export default SkillsApp
