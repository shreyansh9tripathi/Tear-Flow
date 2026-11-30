
const projects = [
  {
    number: "01",
    category: "Web Development",
    title: "Business Website",
    description:
      "A modern website concept designed to establish a strong online presence for a business.",
    status: "Concept Project",
  },
  {
    number: "02",
    category: "Business Automation",
    title: "Smart Management System",
    description:
      "A dashboard concept for managing daily business operations and workflows.",
    status: "Prototype",
  },
  {
    number: "03",
    category: "AI Solutions",
    title: "AI Assistant",
    description:
      "An intelligent assistant concept to help users access information faster.",
    status: "Prototype",
  },
];

function ProjectsPreview() {
  return (
    <section className="projects-section">
      <div className="section-heading">
        <p className="section-tag">OUR WORK</p>
        <h2>Featured <span>Projects</span></h2>
        <p>
          Ideas transformed into digital experiences.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-visual">
              <span>{project.number}</span>
              <div className="project-symbol">✳</div>
              <small>{project.category}</small>
            </div>

            <div className="project-info">
              <span className="project-status">{project.status}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="project-link">Explore Project ↗</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsPreview;
