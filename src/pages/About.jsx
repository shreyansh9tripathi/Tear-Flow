
import { Link } from "react-router-dom";

function About() {
  const reasons = [
    {
      number: "01",
      title: "Technology Driven",
      description:
        "We use modern technologies to create practical and scalable digital solutions.",
    },
    {
      number: "02",
      title: "Client Focused",
      description:
        "Every project begins with understanding the actual needs and goals of the client.",
    },
    {
      number: "03",
      title: "Creative Approach",
      description:
        "We combine thoughtful design with innovative problem-solving.",
    },
    {
      number: "04",
      title: "Continuous Growth",
      description:
        "We believe in learning, improving and building better solutions with every project.",
    },
  ];

  return (
    <main className="tf-about">

      {/* ABOUT HERO */}
      <section className="tf-about-hero">

        <div className="tf-about-content">
          <span className="tf-about-eyebrow">
            <span></span> WHO WE ARE
          </span>

          <h1>
            About
            <br />
            <span className="tf-gradient-text">TearFlow.</span>
          </h1>

          <h2>
            Building a Smarter
            <br />
            Digital Tomorrow.
          </h2>

          <p>
            TearFlow is a technology-focused digital initiative
            built around innovation, creativity and practical
            problem-solving. We aim to turn ideas into useful
            digital experiences.
          </p>

          <div className="tf-about-actions">
            <Link to="/services" className="tf-primary-btn">
              Explore Services <span>↗</span>
            </Link>

            <Link to="/contact" className="tf-secondary-btn">
              Get in Touch <span>↗</span>
            </Link>
          </div>

          <div className="tf-about-caption">
            <span>CREATIVITY</span>
            <i></i>
            <span>TECHNOLOGY</span>
            <i></i>
            <span>INNOVATION</span>
          </div>
        </div>

        {/* GEOMETRIC CUBE ART */}
        <div className="tf-about-art">
          <div className="tf-cube-glow"></div>

          <div className="tf-cube-scene">
            <div className="tf-cube tf-cube-one">
              <div className="tf-cube-face front"></div>
              <div className="tf-cube-face back"></div>
              <div className="tf-cube-face right"></div>
              <div className="tf-cube-face left"></div>
              <div className="tf-cube-face top"></div>
              <div className="tf-cube-face bottom"></div>
            </div>

            <div className="tf-cube tf-cube-two">
              <div className="tf-cube-face front"></div>
              <div className="tf-cube-face back"></div>
              <div className="tf-cube-face right"></div>
              <div className="tf-cube-face left"></div>
              <div className="tf-cube-face top"></div>
              <div className="tf-cube-face bottom"></div>
            </div>

            <div className="tf-cube tf-cube-three">
              <div className="tf-cube-face front"></div>
              <div className="tf-cube-face back"></div>
              <div className="tf-cube-face right"></div>
              <div className="tf-cube-face left"></div>
              <div className="tf-cube-face top"></div>
              <div className="tf-cube-face bottom"></div>
            </div>

            <div className="tf-cube tf-cube-four">
              <div className="tf-cube-face front"></div>
              <div className="tf-cube-face back"></div>
              <div className="tf-cube-face right"></div>
              <div className="tf-cube-face left"></div>
              <div className="tf-cube-face top"></div>
              <div className="tf-cube-face bottom"></div>
            </div>

            <div className="tf-cube tf-cube-five">
              <div className="tf-cube-face front"></div>
              <div className="tf-cube-face back"></div>
              <div className="tf-cube-face right"></div>
              <div className="tf-cube-face left"></div>
              <div className="tf-cube-face top"></div>
              <div className="tf-cube-face bottom"></div>
            </div>
          </div>

          <div className="tf-about-art-label">
            <span>✦</span>
            IDEAS INTO INNOVATION
          </div>
        </div>
      </section>

      {/* ABOUT INTRO */}
      <section className="tf-about-intro">

        <div className="tf-about-intro-visual">
          <div className="tf-workspace-frame">
            <div className="tf-workspace-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="tf-workspace-content">
              <div className="tf-workspace-sidebar">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
              </div>

              <div className="tf-workspace-main">
                <div className="tf-workspace-heading"></div>
                <div className="tf-workspace-line"></div>
                <div className="tf-workspace-line short"></div>

                <div className="tf-workspace-cards">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>

                <div className="tf-workspace-chart"></div>
              </div>
            </div>
          </div>

          <div className="tf-workspace-glow"></div>
        </div>

        <div className="tf-about-intro-text">
          <span className="tf-section-label">OUR STORY</span>

          <h2>
            We believe in
            <br />
            <span className="tf-gradient-text">
              building with purpose.
            </span>
          </h2>

          <p>
            Technology is more than just code. It is about
            solving problems, simplifying work and creating
            experiences that make a difference.
          </p>

          <p>
            TearFlow brings development, design and automation
            together to explore better ways of doing things.
            Our focus is on meaningful ideas and thoughtful execution.
          </p>

          <Link to="/process" className="tf-text-link">
            Discover Our Process <span>↗</span>
          </Link>
        </div>

      </section>

      {/* WHY TEARFLOW */}
      <section className="tf-about-reasons">

        <div className="tf-about-section-heading">
          <span className="tf-section-label">WHY TEARFLOW</span>

          <h2>
            What makes our
            <br />
            <span className="tf-gradient-text">approach different?</span>
          </h2>

          <p>
            A thoughtful combination of technology,
            creativity and a problem-solving mindset.
          </p>
        </div>

        <div className="tf-reason-grid">
          {reasons.map((reason) => (
            <article className="tf-reason-card" key={reason.number}>
              <span className="tf-reason-number">{reason.number}</span>

              <div className="tf-reason-icon">✦</div>

              <h3>{reason.title}</h3>

              <p>{reason.description}</p>

              <div className="tf-reason-line"></div>
            </article>
          ))}
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="tf-about-values">

        <article className="tf-value-card">
          <span className="tf-value-icon">◈</span>
          <span className="tf-section-label">OUR MISSION</span>
          <h2>Make technology more meaningful.</h2>
          <p>
            To explore and build digital solutions that
            simplify processes and help ideas grow.
          </p>
        </article>

        <article className="tf-value-card tf-value-card-highlight">
          <span className="tf-value-icon">✧</span>
          <span className="tf-section-label">OUR VISION</span>
          <h2>Build what comes next.</h2>
          <p>
            To grow as a creative technology studio
            that turns ambitious ideas into useful
            digital experiences.
          </p>
        </article>

      </section>

      {/* CTA */}
      <section className="tf-home-cta tf-about-cta">
        <div>
          <span className="tf-section-label">LET'S CREATE TOGETHER</span>
          <h2>
            Have an idea?
            <span className="tf-gradient-text"> Let's build it.</span>
          </h2>
          <p>Let's discuss how technology can help bring it to life.</p>
        </div>

        <Link to="/quote" className="tf-primary-btn">
          Start a Project <span>↗</span>
        </Link>
      </section>

    </main>
  );
}

export default About;
