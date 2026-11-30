
import { Link } from "react-router-dom";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Understanding Your Vision",
    description:
      "We start by understanding your business, goals, audience and the challenges you want to solve.",
    icon: "⌕",
    points: ["Initial discussion", "Requirement gathering", "Goal definition"],
  },
  {
    number: "02",
    title: "Strategize",
    subtitle: "Planning The Right Direction",
    description:
      "We turn your requirements into a practical roadmap with the right features, technologies and priorities.",
    icon: "◈",
    points: ["Project roadmap", "Technology selection", "Feature planning"],
  },
  {
    number: "03",
    title: "Design",
    subtitle: "Creating The Experience",
    description:
      "We shape the structure and user experience, creating a visual direction before development begins.",
    icon: "✧",
    points: ["Wireframes", "Interface design", "User experience"],
  },
  {
    number: "04",
    title: "Develop",
    subtitle: "Turning Ideas Into Reality",
    description:
      "Our development process brings the approved design and planned functionality together into a working solution.",
    icon: "⌘",
    points: ["Frontend development", "Backend integration", "Core functionality"],
  },
  {
    number: "05",
    title: "Test & Refine",
    subtitle: "Making It Work Better",
    description:
      "We test important workflows, identify issues and refine the experience before the final handover.",
    icon: "✓",
    points: ["Functional testing", "Bug fixing", "Performance review"],
  },
  {
    number: "06",
    title: "Launch & Support",
    subtitle: "Ready For The Next Step",
    description:
      "We prepare the solution for launch and discuss the support and improvements needed as your business grows.",
    icon: "↗",
    points: ["Final deployment", "Project handover", "Future improvements"],
  },
];

function Process() {
  return (
    <main className="tf-process">

      {/* HERO */}
      <section className="tf-process-hero">
        <div className="tf-process-hero-content">
          <span className="tf-section-label">
            <span className="tf-process-status"></span>
            HOW WE WORK
          </span>

          <h1>
            From Idea
            <br />
            <span className="tf-gradient-text">To Impact.</span>
          </h1>

          <p>
            A clear process.
            <br />
            A thoughtful approach.
            <br />
            Better digital experiences.
          </p>

          <div className="tf-process-intro">
            Every successful project starts with understanding.
            Our structured workflow keeps the journey clear,
            collaborative and focused.
          </div>

          <Link to="/quote" className="tf-primary-btn">
            Start Your Journey <span>↗</span>
          </Link>
        </div>

        <div className="tf-process-hero-art">
          <div className="tf-process-glow"></div>

          <div className="tf-process-orbit orbit-one"></div>
          <div className="tf-process-orbit orbit-two"></div>
          <div className="tf-process-orbit orbit-three"></div>

          <div className="tf-process-core">
            <span>TF</span>
            <small>THE PROCESS</small>
          </div>

          <div className="tf-process-node node-one">01</div>
          <div className="tf-process-node node-two">02</div>
          <div className="tf-process-node node-three">03</div>
          <div className="tf-process-node node-four">04</div>
        </div>
      </section>

      {/* INTRO */}
      <section className="tf-process-intro-section">
        <div>
          <span className="tf-section-label">OUR APPROACH</span>
          <h2>
            Six stages.
            <span className="tf-gradient-text"> One vision.</span>
          </h2>
        </div>

        <p>
          From the first conversation to the final delivery,
          each stage has a purpose. We keep you involved
          throughout the journey.
        </p>
      </section>

      {/* TIMELINE */}
      <section className="tf-process-timeline">
        <div className="tf-timeline-line">
          <div className="tf-timeline-line-fill"></div>
        </div>

        {processSteps.map((step, index) => (
          <article
            className={`tf-process-step ${
              index % 2 === 1 ? "reverse" : ""
            }`}
            key={step.number}
          >
            <div className="tf-process-step-marker">
              <span>{step.number}</span>
            </div>

            <div className="tf-process-step-card">
              <div className="tf-process-step-top">
                <span className="tf-process-step-icon">{step.icon}</span>
                <span className="tf-process-step-number">{step.number}</span>
              </div>

              <span className="tf-process-step-subtitle">
                {step.subtitle}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

              <div className="tf-process-step-points">
                {step.points.map((point) => (
                  <span key={point}>
                    <i>✓</i> {point}
                  </span>
                ))}
              </div>

              <div className="tf-process-card-glow"></div>
            </div>

            <div className="tf-process-step-spacer">
              <span>STAGE {step.number}</span>
              <div className="tf-process-spacer-line"></div>
            </div>
          </article>
        ))}
      </section>

      {/* COLLABORATION */}
      <section className="tf-process-collaboration">
        <div className="tf-collab-art">
          <div className="tf-collab-ring"></div>
          <div className="tf-collab-ring ring-two"></div>
          <div className="tf-collab-center">✧</div>
          <span className="tf-collab-dot dot-one"></span>
          <span className="tf-collab-dot dot-two"></span>
          <span className="tf-collab-dot dot-three"></span>
        </div>

        <div className="tf-collab-content">
          <span className="tf-section-label">BUILT TOGETHER</span>

          <h2>
            Your vision.
            <br />
            <span className="tf-gradient-text">Our collaboration.</span>
          </h2>

          <p>
            Great digital solutions come from clear communication
            and shared understanding. Your feedback remains an
            important part of every stage.
          </p>

          <Link to="/contact" className="tf-primary-btn">
            Let's Talk <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="tf-home-cta tf-process-cta">
        <div>
          <span className="tf-section-label">READY TO BEGIN?</span>
          <h2>
            Let's make your
            <span className="tf-gradient-text"> next idea real.</span>
          </h2>
          <p>Start with a conversation. Build something meaningful.</p>
        </div>

        <Link to="/quote" className="tf-primary-btn">
          Get a Quote <span>↗</span>
        </Link>
      </section>

    </main>
  );
}

export default Process;
