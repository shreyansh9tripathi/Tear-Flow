
import { Link } from "react-router-dom";

const industries = [
  {
    number: "01",
    icon: "⌘",
    title: "Education",
    description:
      "Digital platforms for coaching institutes, schools and learning communities.",
    examples: ["Student Management", "Smart Attendance", "Learning Platforms"],
    visual: "education",
  },
  {
    number: "02",
    icon: "✚",
    title: "Healthcare",
    description:
      "Technology concepts that simplify appointments, records and healthcare workflows.",
    examples: ["Appointment Systems", "Patient Records", "Digital Platforms"],
    visual: "healthcare",
  },
  {
    number: "03",
    icon: "◈",
    title: "Retail & E-commerce",
    description:
      "Digital shopping and business management experiences for modern retail.",
    examples: ["Online Stores", "Inventory Systems", "Order Management"],
    visual: "retail",
  },
  {
    number: "04",
    icon: "⚙",
    title: "Manufacturing",
    description:
      "Practical software concepts for production workflows and operational visibility.",
    examples: ["Workflow Automation", "Monitoring", "Data Dashboards"],
    visual: "manufacturing",
  },
  {
    number: "05",
    icon: "✧",
    title: "Hospitality",
    description:
      "Digital experiences for restaurants, hotels and customer-facing businesses.",
    examples: ["QR Ordering", "Booking Systems", "Customer Experience"],
    visual: "hospitality",
  },
  {
    number: "06",
    icon: "⌁",
    title: "Small Businesses",
    description:
      "Affordable and scalable digital tools for growing businesses and entrepreneurs.",
    examples: ["Business Websites", "CRM Systems", "Automation"],
    visual: "business",
  },
];

function IndustryVisual({ type }) {
  return (
    <div className={`tf-industry-visual tf-industry-${type}`}>
      <div className="tf-industry-visual-glow"></div>

      <div className="tf-industry-visual-frame">
        <div className="tf-industry-visual-top">
          <span></span><span></span><span></span>
        </div>

        <div className="tf-industry-visual-content">

          {type === "education" && (
            <div className="tf-industry-education-art">
              <div className="tf-edu-book book-one"></div>
              <div className="tf-edu-book book-two"></div>
              <div className="tf-edu-cap">◆</div>
              <div className="tf-edu-base"></div>
            </div>
          )}

          {type === "healthcare" && (
            <div className="tf-industry-health-art">
              <div className="tf-health-ring"></div>
              <div className="tf-health-cross">+</div>
              <div className="tf-health-pulse">
                <span></span>
              </div>
            </div>
          )}

          {type === "retail" && (
            <div className="tf-industry-retail-art">
              <div className="tf-retail-bag">
                <div className="tf-retail-handle"></div>
                <span>TF</span>
              </div>
              <div className="tf-retail-orbit"></div>
            </div>
          )}

          {type === "manufacturing" && (
            <div className="tf-industry-factory-art">
              <div className="tf-factory-building">
                <div></div><div></div><div></div>
              </div>
              <div className="tf-factory-smoke"></div>
            </div>
          )}

          {type === "hospitality" && (
            <div className="tf-industry-hospitality-art">
              <div className="tf-hotel-building">
                <div className="tf-hotel-windows"></div>
              </div>
              <div className="tf-hotel-star">✦</div>
            </div>
          )}

          {type === "business" && (
            <div className="tf-industry-business-art">
              <div className="tf-business-core">TF</div>
              <div className="tf-business-orbit orbit-one"></div>
              <div className="tf-business-orbit orbit-two"></div>
              <span className="tf-business-node node-one">↗</span>
              <span className="tf-business-node node-two">⌘</span>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function Industries() {
  return (
    <main className="tf-industries">

      {/* HERO */}
      <section className="tf-industries-hero">
        <div className="tf-industries-hero-content">
          <span className="tf-section-label">
            <span className="tf-industry-status"></span>
            INDUSTRIES WE SERVE
          </span>

          <h1>
            Technology for
            <br />
            <span className="tf-gradient-text">Every Industry.</span>
          </h1>

          <p>
            Different Industries.
            <br />
            One Digital Vision.
          </p>

          <div className="tf-industries-intro">
            We explore technology solutions across different
            industries, understanding their challenges and
            building around their needs.
          </div>

          <Link to="/quote" className="tf-primary-btn">
            Discuss Your Industry <span>↗</span>
          </Link>
        </div>

        <div className="tf-industries-hero-art">
          <div className="tf-industry-building-glow"></div>

          <div className="tf-building-orbit orbit-a"></div>
          <div className="tf-building-orbit orbit-b"></div>

          <div className="tf-futuristic-building">
            <div className="tf-building-roof"></div>
            <div className="tf-building-front">
              <div className="tf-building-windows">
                {Array.from({ length: 12 }).map((_, index) => (
                  <span key={index}></span>
                ))}
              </div>
            </div>
            <div className="tf-building-side"></div>
            <div className="tf-building-base"></div>
          </div>

          <div className="tf-building-label">
            <span></span> DIGITAL ECOSYSTEM
          </div>
        </div>
      </section>

      {/* INDUSTRY CARDS */}
      <section className="tf-industry-list">

        <div className="tf-industry-list-heading">
          <div>
            <span className="tf-section-label">OUR INDUSTRY FOCUS</span>
            <h2>
              Built around
              <span className="tf-gradient-text"> real needs.</span>
            </h2>
          </div>

          <p>
            Every industry has its own challenges.
            We look at the problem before choosing the technology.
          </p>
        </div>

        <div className="tf-industry-grid">
          {industries.map((industry) => (
            <article className="tf-industry-card" key={industry.number}>

              <div className="tf-industry-card-top">
                <span>{industry.number}</span>
                <span className="tf-industry-card-icon">
                  {industry.icon}
                </span>
              </div>

              <IndustryVisual type={industry.visual} />

              <h3>{industry.title}</h3>
              <p>{industry.description}</p>

              <div className="tf-industry-examples">
                {industry.examples.map((example) => (
                  <span key={example}>{example}</span>
                ))}
              </div>

              <Link to="/quote" className="tf-industry-link">
                Explore Solutions <span>↗</span>
              </Link>

              <div className="tf-industry-card-glow"></div>
            </article>
          ))}
        </div>
      </section>

      {/* CLOSING SECTION */}
      <section className="tf-industries-bottom">
        <div className="tf-industries-bottom-art">
          <div className="tf-bottom-orbit"></div>
          <div className="tf-bottom-core">TF</div>
          <span className="tf-bottom-node node-a">01</span>
          <span className="tf-bottom-node node-b">02</span>
          <span className="tf-bottom-node node-c">03</span>
        </div>

        <div className="tf-industries-bottom-content">
          <span className="tf-section-label">YOUR INDUSTRY, YOUR SOLUTION</span>
          <h2>
            Have a unique
            <span className="tf-gradient-text"> challenge?</span>
          </h2>
          <p>
            Tell us about your industry and the problem
            you want to solve. Let's explore a practical
            digital solution together.
          </p>

          <Link to="/contact" className="tf-primary-btn">
            Talk to Our Team <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Industries;
