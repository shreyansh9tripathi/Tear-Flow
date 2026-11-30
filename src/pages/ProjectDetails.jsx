
import { Link, useParams } from "react-router-dom";

const projectsData = [
  {
    slug: "smart-coaching-management-system",
    category: "EDUCATION / SOFTWARE",
    title: "Smart Coaching Management System",
    subtitle: "Making everyday institute operations simpler.",
    description:
      "A proposed digital platform concept for managing students, attendance, batches and fee-related workflows from one place.",
    visual: "coaching",
    number: "01",
    status: "CONCEPT PROJECT",
    challenge:
      "Managing student records, attendance, batches and fee reminders manually can create repetitive work for coaching institutes.",
    solution:
      "A centralised management platform can bring these everyday activities into one organised digital workflow.",
    features: [
      "Student record management",
      "Attendance tracking",
      "Parent notification workflow",
      "Fee reminder management",
      "Batch and schedule organisation",
    ],
    stack: ["React", "Node.js", "Database", "REST API"],
    outcome:
      "A concept for bringing important coaching operations together in a structured and accessible interface.",
  },
  {
    slug: "restaurant-qr-ordering",
    category: "HOSPITALITY / WEB",
    title: "Restaurant QR Ordering",
    subtitle: "A simpler way to explore and order.",
    description:
      "A digital restaurant ordering concept designed to let customers explore menu items and place orders through a QR-based experience.",
    visual: "restaurant",
    number: "02",
    status: "CONCEPT PROJECT",
    challenge:
      "Traditional menu and ordering processes can involve repeated coordination between customers and restaurant staff.",
    solution:
      "A QR-based digital menu can make menu discovery and order submission more convenient.",
    features: [
      "Digital menu presentation",
      "QR-based menu access",
      "Category-wise food browsing",
      "Order submission interface",
      "Mobile-friendly experience",
    ],
    stack: ["React", "JavaScript", "Node.js", "REST API"],
    outcome:
      "A concept for a more accessible digital menu and ordering journey.",
  },
  {
    slug: "certificate-verification-system",
    category: "VERIFICATION / SOFTWARE",
    title: "Certificate Verification System",
    subtitle: "Making document verification more structured.",
    description:
      "A prototype concept for checking certificate information using QR-based verification and document data comparison.",
    visual: "certificate",
    number: "03",
    status: "PROTOTYPE CONCEPT",
    challenge:
      "Checking certificate information manually can be time-consuming and may make it difficult to identify inconsistencies.",
    solution:
      "A verification workflow can compare extracted document information against authorised records and flag mismatches for review.",
    features: [
      "Certificate information extraction",
      "QR-based verification flow",
      "Record comparison",
      "Hash-based integrity checking",
      "Verification status display",
    ],
    stack: ["React", "Node.js", "SQL", "SHA-256", "OCR"],
    outcome:
      "A prototype approach for organising certificate checks and highlighting records that need further review.",
  },
  {
    slug: "ecommerce-platform",
    category: "RETAIL / WEB",
    title: "E-commerce Platform",
    subtitle: "A focused digital storefront experience.",
    description:
      "A web platform concept designed around product discovery, organised categories and a clear shopping journey.",
    visual: "commerce",
    number: "04",
    status: "CONCEPT PROJECT",
    challenge:
      "A digital storefront needs to make product discovery, browsing and shopping actions easy to understand.",
    solution:
      "A structured storefront experience can organise products and guide customers through a clear interface.",
    features: [
      "Product catalogue layout",
      "Category-based browsing",
      "Product detail pages",
      "Shopping cart interface",
      "Responsive storefront",
    ],
    stack: ["React", "CSS", "Node.js", "Database"],
    outcome:
      "A concept for an organised storefront that can be extended with product, order and payment functionality.",
  },
];

function ProjectArtwork({ type }) {
  return (
    <div className={`tf-project-detail-art art-${type}`}>
      {type === "coaching" && (
        <div className="tf-pd-dashboard">
          <div className="tf-pd-dash-sidebar">
            <span>TF.</span>
            <i></i><i></i><i></i><i></i>
          </div>
          <div className="tf-pd-dash-main">
            <div className="tf-pd-dash-heading"></div>
            <div className="tf-pd-dash-stats">
              <i></i><i></i><i></i>
            </div>
            <div className="tf-pd-dash-chart">
              <span></span><span></span><span></span>
              <span></span><span></span><span></span>
            </div>
          </div>
        </div>
      )}

      {type === "restaurant" && (
        <div className="tf-pd-phone">
          <div className="tf-pd-phone-top"></div>
          <div className="tf-pd-food-circle">✦</div>
          <div className="tf-pd-phone-line"></div>
          <div className="tf-pd-phone-line short"></div>
          <div className="tf-pd-food-list">
            <i></i><i></i><i></i>
          </div>
          <div className="tf-pd-phone-button"></div>
        </div>
      )}

      {type === "certificate" && (
        <div className="tf-pd-certificate">
          <div className="tf-pd-cert-seal">✓</div>
          <span>CERTIFICATE</span>
          <div className="tf-pd-cert-line"></div>
          <div className="tf-pd-cert-line short"></div>
          <div className="tf-pd-cert-sign"></div>
        </div>
      )}

      {type === "commerce" && (
        <div className="tf-pd-commerce">
          <div className="tf-pd-commerce-top"></div>
          <div className="tf-pd-product-grid">
            <i></i><i></i><i></i><i></i>
          </div>
          <div className="tf-pd-commerce-footer"></div>
        </div>
      )}

      <span className="tf-pd-art-label">TEARFLOW / PROJECT</span>
    </div>
  );
}

function ProjectDetails() {
  const { slug } = useParams();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="tf-pd-not-found">
        <span className="tf-pd-eyebrow">PROJECT NOT FOUND</span>
        <h1>Nothing here yet.</h1>
        <p>The project you're looking for is unavailable.</p>
        <Link to="/projects" className="tf-pd-back">
          ← Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="tf-project-detail">
      <div className="tf-pd-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/projects">Projects</Link>
        <span>/</span>
        <span>{project.title}</span>
      </div>

      <section className="tf-pd-hero">
        <div className="tf-pd-hero-content">
          <span className="tf-pd-eyebrow">
            PROJECT {project.number} / {project.category}
          </span>

          <h1>{project.title}</h1>
          <h2>{project.subtitle}</h2>
          <p>{project.description}</p>

          <div className="tf-pd-status">
            <span></span>
            {project.status}
          </div>
        </div>

        <div className="tf-pd-hero-art">
          <ProjectArtwork type={project.visual} />
        </div>
      </section>

      <section className="tf-pd-overview">
        <div className="tf-pd-section-heading">
          <span className="tf-pd-eyebrow">01 / PROJECT OVERVIEW</span>
          <h2>
            Understanding the <span>idea.</span>
          </h2>
        </div>

        <p>{project.description}</p>
      </section>

      <section className="tf-pd-problem-solution">
        <div className="tf-pd-info-card">
          <span className="tf-pd-eyebrow">02 / THE CHALLENGE</span>
          <div className="tf-pd-info-icon">⌁</div>
          <h3>The Problem</h3>
          <p>{project.challenge}</p>
        </div>

        <div className="tf-pd-info-card solution-card">
          <span className="tf-pd-eyebrow">03 / OUR APPROACH</span>
          <div className="tf-pd-info-icon">✳</div>
          <h3>The Solution</h3>
          <p>{project.solution}</p>
        </div>
      </section>

      <section className="tf-pd-features">
        <div className="tf-pd-section-heading">
          <span className="tf-pd-eyebrow">04 / CORE CAPABILITIES</span>
          <h2>
            What makes it <span>work.</span>
          </h2>
        </div>

        <div className="tf-pd-feature-grid">
          {project.features.map((feature, index) => (
            <div className="tf-pd-feature" key={feature}>
              <span>0{index + 1}</span>
              <h3>{feature}</h3>
              <i>↗</i>
            </div>
          ))}
        </div>
      </section>

      <section className="tf-pd-tech">
        <div>
          <span className="tf-pd-eyebrow">05 / TECHNOLOGY</span>
          <h2>
            Built with the <span>right tools.</span>
          </h2>
          <p>
            Technologies listed for this project concept and its intended
            implementation.
          </p>
        </div>

        <div className="tf-pd-tech-list">
          {project.stack.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      <section className="tf-pd-outcome">
        <span className="tf-pd-eyebrow">06 / PROJECT DIRECTION</span>
        <h2>
          Designed around <span>real needs.</span>
        </h2>
        <p>{project.outcome}</p>
      </section>

      <section className="tf-pd-bottom">
        <div>
          <span className="tf-pd-eyebrow">HAVE A SIMILAR IDEA?</span>
          <h2>Let's create something together.</h2>
          <p>Tell us about the problem you want to solve.</p>
        </div>

        <Link to="/quote" className="tf-pd-cta-button">
          Discuss Your Project <span>↗</span>
        </Link>
      </section>

      <div className="tf-pd-back-row">
        <Link to="/projects">← Explore More Projects</Link>
      </div>
    </main>
  );
}

export default ProjectDetails;
