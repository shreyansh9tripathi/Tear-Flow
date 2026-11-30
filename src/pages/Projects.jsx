
import { useState } from "react";
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    title: "Smart Coaching Management",
    category: "Software",
    type: "Education Platform",
    description:
      "A concept for managing student records, attendance, batches and fee notifications.",
    slug: "smart-coaching-management-system",
    visual: "coaching",
    tags: ["React", "Node.js", "Dashboard"],
  },
  {
    number: "02",
    title: "Restaurant QR Ordering",
    category: "Web",
    type: "Restaurant Solution",
    description:
      "A digital menu and QR-based ordering experience for restaurant customers.",
    slug: "restaurant-qr-ordering",
    visual: "restaurant",
    tags: ["Web App", "QR", "UI/UX"],
  },
  {
    number: "03",
    title: "Certificate Verification",
    category: "Software",
    type: "Verification System",
    description:
      "A prototype concept for certificate verification using QR codes and hash matching.",
    slug: "certificate-verification-system",
    visual: "certificate",
    tags: ["Node.js", "QR", "SHA-256"],
  },
  {
    number: "04",
    title: "E-commerce Platform",
    category: "Web",
    type: "Digital Commerce",
    description:
      "A concept for an online shopping experience with product browsing and order management.",
    slug: "ecommerce-platform",
    visual: "commerce",
    tags: ["React", "Commerce", "UI/UX"],
  },
];

const categories = ["All", "Web", "Software", "AI", "Automation"];

function ProjectVisual({ type }) {
  return (
    <div className={`tf-project-visual tf-visual-${type}`}>

      <div className="tf-visual-window">
        <div className="tf-visual-toolbar">
          <span></span><span></span><span></span>
          <div className="tf-visual-address"></div>
        </div>

        {type === "coaching" && (
          <div className="tf-dashboard-preview">
            <div className="tf-preview-sidebar">
              <i></i><i></i><i></i><i></i>
            </div>
            <div className="tf-preview-content">
              <div className="tf-preview-title"></div>
              <div className="tf-preview-stats">
                <i></i><i></i><i></i>
              </div>
              <div className="tf-preview-graph">
                <span></span><span></span><span></span>
                <span></span><span></span><span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        {type === "restaurant" && (
          <div className="tf-restaurant-preview">
            <div className="tf-food-circle">✦</div>
            <div className="tf-food-title"></div>
            <div className="tf-food-subtitle"></div>
            <div className="tf-food-menu">
              <i></i><i></i><i></i>
            </div>
          </div>
        )}

        {type === "certificate" && (
          <div className="tf-certificate-preview">
            <div className="tf-certificate-sheet">
              <div className="tf-cert-emblem">✧</div>
              <div className="tf-cert-line"></div>
              <div className="tf-cert-line short"></div>
              <div className="tf-cert-details"></div>
              <div className="tf-cert-qr">▦</div>
            </div>
            <div className="tf-cert-check">✓ VERIFIED</div>
          </div>
        )}

        {type === "commerce" && (
          <div className="tf-commerce-preview">
            <div className="tf-commerce-heading"></div>
            <div className="tf-product-grid">
              <div><i></i><span></span></div>
              <div><i></i><span></span></div>
              <div><i></i><span></span></div>
            </div>
          </div>
        )}
      </div>

      <div className="tf-project-visual-glow"></div>
    </div>
  );
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main className="tf-projects">

      {/* PROJECT HERO */}
      <section className="tf-projects-hero">
        <div>
          <span className="tf-section-label">
            <span className="tf-project-status"></span>
            OUR PORTFOLIO
          </span>

          <h1>
            Our <span className="tf-gradient-text">Projects.</span>
          </h1>

          <p>
            Exploring Ideas.
            <br />
            Creating Digital Experiences.
          </p>

          <div className="tf-projects-intro">
            A collection of project concepts and prototypes
            exploring technology, design and practical solutions.
          </div>
        </div>

        <div className="tf-projects-hero-art">
          <div className="tf-projects-art-glow"></div>
          <div className="tf-projects-art-ring"></div>
          <div className="tf-projects-art-ring ring-two"></div>
          <div className="tf-projects-art-center">
            <span>TF</span>
            <small>CREATIVE WORK</small>
          </div>
          <div className="tf-project-art-orbit orbit-a">✧</div>
          <div className="tf-project-art-orbit orbit-b">⌘</div>
          <div className="tf-project-art-orbit orbit-c">◈</div>
        </div>
      </section>

      {/* PROJECT FILTERS */}
      <section className="tf-project-gallery">

        <div className="tf-project-gallery-heading">
          <div>
            <span className="tf-section-label">SELECTED WORK</span>
            <h2>
              Ideas brought
              <span className="tf-gradient-text"> to life.</span>
            </h2>
          </div>

          <span className="tf-project-count">
            {filteredProjects.length.toString().padStart(2, "0")} PROJECTS
          </span>
        </div>

        <div className="tf-project-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "tf-filter active"
                  : "tf-filter"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="tf-project-grid">
          {filteredProjects.map((project) => (
            <article className="tf-project-card" key={project.number}>

              <Link
                to={`/projects/${project.slug}`}
                className="tf-project-image-link"
                aria-label={`View ${project.title}`}
              >
                <ProjectVisual type={project.visual} />
                <span className="tf-project-image-arrow">↗</span>
              </Link>

              <div className="tf-project-info">
                <div className="tf-project-meta">
                  <span>{project.type}</span>
                  <span>{project.number}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tf-project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="tf-project-view"
                >
                  View Project <span>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="tf-project-empty">
            <span>✧</span>
            <h3>More projects are on the way.</h3>
            <p>We're exploring ideas in this category.</p>
          </div>
        )}
      </section>

      {/* PROJECT CTA */}
      <section className="tf-home-cta tf-projects-cta">
        <div>
          <span className="tf-section-label">YOUR IDEA COULD BE NEXT</span>
          <h2>
            Have a project?
            <span className="tf-gradient-text"> Let's create it.</span>
          </h2>
          <p>Let's discuss your vision and explore what's possible.</p>
        </div>

        <Link to="/quote" className="tf-primary-btn">
          Start a Project <span>↗</span>
        </Link>
      </section>

    </main>
  );
}

export default Projects;
