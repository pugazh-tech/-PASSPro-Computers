
import "./Projects.css";

const projects = [
  {
    number: "01",
    category: "WEB DEVELOPMENT",
    title: "Business Website",
    description:
      "A responsive website concept designed to present a business, its services and contact information.",
    technologies: ["React", "CSS", "JavaScript"],
    type: "web",
    label: "WEB"
  },
  {
    number: "02",
    category: "DATA & ANALYTICS",
    title: "Retail Sales Analytics",
    description:
      "A sample analytics project that explores retail sales data to identify patterns and business insights.",
    technologies: ["Python", "Pandas", "Power BI"],
    type: "analytics",
    label: "DATA"
  },
  {
    number: "03",
    category: "APPLICATION DEVELOPMENT",
    title: "Smart Expense Manager",
    description:
      "A sample application concept for recording expenses, tracking spending and understanding budgets.",
    technologies: ["Python", "SQL", "UI Design"],
    type: "app",
    label: "APP"
  }
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="projects-label">
            <span></span>
            OUR WORK
            <span></span>
          </span>

          <h2>
            Ideas Into
            <br />
            <span>Digital Experiences.</span>
          </h2>

          <p>
            Explore selected project concepts demonstrating
            our approach to technology, software and data.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              className={`project-card ${project.type}`}
              key={project.number}
            >
              <div className="project-visual">
                <span className="project-visual-label">
                  {project.label}
                </span>

                <span className="project-visual-number">
                  / {project.number}
                </span>

                <div className="project-visual-center">
                  {project.type === "web" && <span>WEB<span>_</span></span>}
                  {project.type === "analytics" && (
                    <div className="analytics-bars">
                      <i></i>
                      <i></i>
                      <i></i>
                      <i></i>
                      <i></i>
                    </div>
                  )}
                  {project.type === "app" && <span className="app-symbol">₹</span>}
                </div>

                <span className="project-visual-caption">
                  PASSPro / PROJECT {project.number}
                </span>
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <span>CREATIVE THINKING</span>
          <span>•</span>
          <span>TECHNOLOGY IN ACTION</span>
        </div>

      </div>
    </section>
  );
}

export default Projects;
