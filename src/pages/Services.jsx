
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      number: "01",
      icon: "⌘",
      title: "Web Development",
      description:
        "Modern, responsive and high-performance websites designed to create meaningful digital experiences.",
      tags: ["React", "Frontend", "Backend"],
    },
    {
      number: "02",
      icon: "▣",
      title: "Custom Software",
      description:
        "Purpose-built software solutions that simplify business operations and solve real-world problems.",
      tags: ["Web Apps", "Dashboards", "Systems"],
    },
    {
      number: "03",
      icon: "⟳",
      title: "Business Automation",
      description:
        "Automate repetitive tasks, streamline workflows and make everyday business operations more efficient.",
      tags: ["Workflows", "Integration", "Efficiency"],
    },
    {
      number: "04",
      icon: "✧",
      title: "AI Solutions",
      description:
        "Explore intelligent features and AI-powered tools that make digital products smarter and more useful.",
      tags: ["AI Tools", "Smart Features", "Innovation"],
    },
    {
      number: "05",
      icon: "◈",
      title: "UI / UX Design",
      description:
        "Clean, intuitive and user-focused interfaces that make digital products easy and enjoyable to use.",
      tags: ["Wireframes", "Prototypes", "Interfaces"],
    },
    {
      number: "06",
      icon: "⌁",
      title: "Digital Consulting",
      description:
        "Technical guidance to help shape ideas, choose suitable technologies and plan digital projects.",
      tags: ["Strategy", "Planning", "Technology"],
    },
  ];

  return (
    <main className="tf-services">

      {/* SERVICES HERO */}
      <section className="tf-services-hero">
        <div className="tf-services-heading">
          <span className="tf-section-label">
            <span className="tf-services-dot"></span>
            WHAT WE OFFER
          </span>

          <h1>
            Our <span className="tf-gradient-text">Services.</span>
          </h1>

          <p>
            Turning Ideas Into
            <br />
            Powerful Digital Solutions.
          </p>

          <div className="tf-services-description">
            We combine technology, creativity and thoughtful
            execution to build digital solutions for evolving
            business needs.
          </div>
        </div>

        <div className="tf-services-visual">
          <div className="tf-services-visual-glow"></div>

          <div className="tf-services-ring tf-services-ring-one"></div>
          <div className="tf-services-ring tf-services-ring-two"></div>
          <div className="tf-services-ring tf-services-ring-three"></div>

          <div className="tf-services-visual-core">
            <span>✧</span>
            <small>INNOVATE</small>
          </div>

          <div className="tf-services-floating tf-services-float-one">
            <span>⌘</span> DEVELOPMENT
          </div>

          <div className="tf-services-floating tf-services-float-two">
            <span>✧</span> INTELLIGENCE
          </div>
        </div>
      </section>

      {/* SERVICE GRID */}
      <section className="tf-services-list">

        <div className="tf-services-list-heading">
          <div>
            <span className="tf-section-label">OUR EXPERTISE</span>
            <h2>
              Solutions built for
              <span className="tf-gradient-text"> what's next.</span>
            </h2>
          </div>

          <p>
            Explore the capabilities that help turn
            ideas into practical digital products.
          </p>
        </div>

        <div className="tf-services-grid">
          {services.map((service) => (
            <article className="tf-service-card" key={service.number}>

              <div className="tf-service-card-top">
                <span className="tf-service-number">
                  {service.number}
                </span>

                <span className="tf-service-arrow">↗</span>
              </div>

              <div className="tf-service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="tf-service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <Link
                to="/quote"
                className="tf-service-link"
                aria-label={`Discuss ${service.title}`}
              >
                Discuss Service <span>↗</span>
              </Link>

              <div className="tf-service-card-glow"></div>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICE APPROACH */}
      <section className="tf-services-approach">
        <div className="tf-approach-visual">
          <div className="tf-approach-orbit"></div>
          <div className="tf-approach-core">TF</div>
          <div className="tf-approach-node node-one">01</div>
          <div className="tf-approach-node node-two">02</div>
          <div className="tf-approach-node node-three">03</div>
        </div>

        <div className="tf-approach-content">
          <span className="tf-section-label">OUR APPROACH</span>

          <h2>
            Not just services.
            <br />
            <span className="tf-gradient-text">
              Thoughtful solutions.
            </span>
          </h2>

          <p>
            Every project is different. We first understand
            the problem, then plan the right approach and
            build a solution around the actual requirements.
          </p>

          <Link to="/process" className="tf-primary-btn">
            Explore Our Process <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="tf-home-cta tf-services-cta">
        <div>
          <span className="tf-section-label">HAVE A PROJECT IN MIND?</span>
          <h2>
            Let's turn your idea
            <span className="tf-gradient-text"> into reality.</span>
          </h2>
          <p>Tell us what you're planning. Let's explore the possibilities.</p>
        </div>

        <Link to="/quote" className="tf-primary-btn">
          Get a Quote <span>↗</span>
        </Link>
      </section>

    </main>
  );
}

export default Services;
