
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
    It started with
    <br />
    <span className="tf-gradient-text">
      observation.
    </span>
    <br />
    It grew into an idea.
  </h2>

  <p>
    We are four students who started noticing everyday
    problems around us. Our journey began with observing
    challenges within our college, where we saw how better
    technology could make everyday processes simpler.
  </p>

  <p>
    Our observations didn't stop there. We noticed similar
    difficulties in restaurants and other businesses.
    That's when we started thinking about using our
    technical knowledge to solve real-world problems.
  </p>

  <p>
    That simple thought became the foundation of TearFlow.
    Today, we bring our ideas and different skills together
    to build practical digital solutions.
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


{/* THE MEANING BEHIND TEARFLOW */}
<section className="tf-tearflow-meaning">
  <div className="tf-about-section-heading">
    <span className="tf-section-label">THE MEANING BEHIND OUR NAME</span>

    <h2>
      Why <span className="tf-gradient-text">TearFlow?</span>
    </h2>

    <p>
      Every tear has a story. Some come from sadness,
      while others come from happiness.
    </p>
  </div>

  <div className="tf-meaning-grid">
    <article className="tf-meaning-card">
      <span className="tf-meaning-symbol">01</span>
      <h3>Tears of Sadness</h3>
      <p>
        Problems, struggles and everyday challenges
        that people and businesses face.
      </p>
    </article>

    <article className="tf-meaning-card tf-meaning-highlight">
      <span className="tf-meaning-symbol">02</span>
      <h3>Tears of Happiness</h3>
      <p>
        Relief, satisfaction and happiness that come
        from solving those problems.
      </p>
    </article>
  </div>

  <div className="tf-meaning-footer">
    <h3>
      From Problems to Possibilities.
    </h3>
    <p>
      We want to turn tears of sadness into tears of
      happiness through technology and innovation.
    </p>
    <span className="tf-gradient-text">
      That's the philosophy of TearFlow.
    </span>
  </div>
</section>

{/* OUR TEAM */}
<section className="tf-about-team">
  <div className="tf-about-section-heading">
    <span className="tf-section-label">THE PEOPLE BEHIND TEARFLOW</span>
    <h2>
      Four minds.
      <br />
      <span className="tf-gradient-text">One vision.</span>
    </h2>
    <p>
      Different perspectives, shared ambition and a common
      passion for solving real-world problems.
    </p>
  </div>

  <div className="tf-team-grid">
    {[
      "Shreyansh Tripathi",
      "Surbhi Singh",
      "Shyam Singh",
      "Sobha Singh",
    ].map((member, index) => (
      <article className="tf-team-card" key={member}>
        <span className="tf-team-number">
          0{index + 1}
        </span>
        <h3>{member}</h3>
        <p>Team TearFlow</p>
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
