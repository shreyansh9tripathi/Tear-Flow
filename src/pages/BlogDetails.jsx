
import { Link, useParams } from "react-router-dom";

const blogData = [
  {
    slug: "building-digital-experiences",
    category: "WEB DEVELOPMENT",
    title: "Building Digital Experiences That Actually Matter",
    description:
      "A look at how thoughtful design, useful functionality and the right technology come together to create meaningful digital products.",
    read: "6 MIN READ",
    visual: "web",
    intro:
      "A digital product is more than a collection of screens and features. It is an experience that helps people solve problems, complete tasks and achieve their goals.",
    sections: [
      {
        heading: "Start With the Problem",
        paragraphs: [
          "Every successful digital solution begins with understanding the problem it needs to solve. Before choosing a technology or designing an interface, understand the people who will use the product.",
          "Clear requirements help teams focus on useful features instead of adding complexity without a purpose.",
        ],
      },
      {
        heading: "Design With the User in Mind",
        paragraphs: [
          "Good design makes technology easier to understand. Navigation, typography, spacing and visual hierarchy should guide users naturally through the experience.",
          "An attractive interface is valuable, but usability should always remain a priority.",
        ],
      },
      {
        heading: "Choose Technology With Purpose",
        paragraphs: [
          "The right technology depends on the project's requirements, available resources and long-term goals. A technology should support the solution rather than dictate it.",
          "A maintainable and scalable foundation makes future improvements easier.",
        ],
      },
    ],
    takeaway: [
      "Understand the problem before building.",
      "Keep the user experience simple and clear.",
      "Select tools according to project requirements.",
      "Test, learn and improve continuously.",
    ],
  },
  {
    slug: "business-automation",
    category: "AUTOMATION",
    title: "Why Businesses Are Moving Towards Automation",
    description:
      "Explore how automating repetitive workflows can help businesses improve their everyday operations.",
    read: "5 MIN READ",
    visual: "automation",
    intro:
      "Many business processes involve repetitive tasks such as sending reminders, updating records and managing routine information. Automation can make these workflows more consistent.",
    sections: [
      {
        heading: "Identify Repetitive Work",
        paragraphs: [
          "Start by observing everyday operations. Find tasks that follow predictable rules and consume time without requiring constant human judgement.",
          "Examples include routine notifications, data entry and status updates.",
        ],
      },
      {
        heading: "Connect Your Workflows",
        paragraphs: [
          "Automation becomes useful when different parts of a workflow communicate with each other. A well-planned system can trigger an action when a particular event occurs.",
          "For example, a fee reminder could be triggered when a payment deadline approaches.",
        ],
      },
      {
        heading: "Keep Human Oversight",
        paragraphs: [
          "Not every decision should be automated. Important exceptions, sensitive decisions and unusual situations may still require human review.",
          "The goal is to support people, not remove necessary judgement.",
        ],
      },
    ],
    takeaway: [
      "Begin with repetitive and predictable tasks.",
      "Define clear triggers and actions.",
      "Keep records of automated activities.",
      "Allow human review when needed.",
    ],
  },
  {
    slug: "simplicity-in-ui-design",
    category: "UI / UX DESIGN",
    title: "The Role of Simplicity in Modern UI Design",
    description:
      "Understand why clarity, consistency and usability matter more than unnecessary visual complexity.",
    read: "4 MIN READ",
    visual: "design",
    intro:
      "A good interface should help users understand what to do without making them think about the interface itself. Simplicity is about removing unnecessary friction.",
    sections: [
      {
        heading: "Build a Clear Visual Hierarchy",
        paragraphs: [
          "Users should be able to identify important information quickly. Consistent headings, spacing and contrast help establish a natural reading order.",
        ],
      },
      {
        heading: "Maintain Consistency",
        paragraphs: [
          "Repeated patterns make an interface easier to learn. Buttons, navigation elements and form controls should behave consistently across pages.",
        ],
      },
      {
        heading: "Remove Unnecessary Complexity",
        paragraphs: [
          "Every element should serve a purpose. Removing distracting elements can make important actions easier to find and complete.",
        ],
      },
    ],
    takeaway: [
      "Prioritise clarity over decoration.",
      "Use consistent components and patterns.",
      "Make important actions easy to find.",
      "Test interfaces with real users.",
    ],
  },
  {
    slug: "choosing-right-technology",
    category: "TECHNOLOGY",
    title: "Choosing the Right Technology for Your Project",
    description:
      "A practical perspective on selecting technologies according to project needs rather than trends.",
    read: "7 MIN READ",
    visual: "technology",
    intro:
      "Choosing a technology stack is an important project decision. The best choice is not necessarily the newest tool; it is the one that fits the problem and the team.",
    sections: [
      {
        heading: "Understand Project Requirements",
        paragraphs: [
          "Consider the expected features, users, performance requirements and integrations before selecting a stack.",
        ],
      },
      {
        heading: "Consider Your Team",
        paragraphs: [
          "The team's existing skills, learning time and ability to maintain the solution are important factors in technology selection.",
        ],
      },
      {
        heading: "Plan for the Future",
        paragraphs: [
          "Think about maintenance, security and possible growth. A practical architecture should make future changes manageable.",
        ],
      },
    ],
    takeaway: [
      "Define requirements first.",
      "Evaluate team skills and resources.",
      "Consider security and maintenance.",
      "Avoid choosing tools only because they are trending.",
    ],
  },
  {
    slug: "business-ideas-to-products",
    category: "BUSINESS",
    title: "Turning Business Ideas Into Digital Products",
    description:
      "From understanding a problem to planning a solution, explore the early stages of product development.",
    read: "5 MIN READ",
    visual: "business",
    intro:
      "An idea becomes a useful digital product when it addresses a real need. The journey requires research, planning, validation and continuous improvement.",
    sections: [
      {
        heading: "Validate the Idea",
        paragraphs: [
          "Understand who faces the problem and how they currently solve it. Conversations with potential users can reveal important requirements.",
        ],
      },
      {
        heading: "Define the First Version",
        paragraphs: [
          "Focus on the essential features that demonstrate the main value of the product. A smaller, focused first version is easier to test and improve.",
        ],
      },
      {
        heading: "Learn From Feedback",
        paragraphs: [
          "Observe how people use the product and identify where they face difficulties. Use this feedback to plan meaningful improvements.",
        ],
      },
    ],
    takeaway: [
      "Validate the problem before building.",
      "Focus on essential features.",
      "Test with real users.",
      "Improve through feedback.",
    ],
  },
  {
    slug: "clear-development-process",
    category: "DEVELOPMENT",
    title: "Why Every Project Needs a Clear Development Process",
    description:
      "Discover how structured planning, testing and refinement contribute to better software projects.",
    read: "6 MIN READ",
    visual: "development",
    intro:
      "Software development involves many connected activities. A clear process helps teams understand what needs to be built, how work should progress and when to review results.",
    sections: [
      {
        heading: "Plan Before Development",
        paragraphs: [
          "A shared understanding of scope, requirements and priorities helps prevent avoidable confusion during implementation.",
        ],
      },
      {
        heading: "Build in Manageable Steps",
        paragraphs: [
          "Breaking work into smaller tasks makes progress easier to track and gives teams opportunities to review their decisions.",
        ],
      },
      {
        heading: "Test and Refine",
        paragraphs: [
          "Testing helps identify functional issues and usability problems. Refinement ensures that the final product meets its intended requirements.",
        ],
      },
    ],
    takeaway: [
      "Document project requirements.",
      "Break work into manageable tasks.",
      "Review progress regularly.",
      "Test before release.",
    ],
  },
];

function ArticleVisual({ type }) {
  return (
    <div className={`tf-detail-visual visual-${type}`}>
      <div className="tf-detail-visual-orbit"></div>
      <div className="tf-detail-visual-core">
        {type === "web" && "WEB"}
        {type === "automation" && "AUTO"}
        {type === "design" && "UI / UX"}
        {type === "technology" && "</>"}
        {type === "business" && "IDEA"}
        {type === "development" && "{ }"}
      </div>
      <span className="tf-detail-visual-caption">TEARFLOW JOURNAL</span>
    </div>
  );
}

function BlogDetails() {
  const { slug } = useParams();
  const article = blogData.find((item) => item.slug === slug);

  if (!article) {
    return (
      <main className="tf-article-not-found">
        <span className="tf-blog-eyebrow">ARTICLE NOT FOUND</span>
        <h1>This page doesn't exist.</h1>
        <p>The article you're looking for may have been moved or is unavailable.</p>
        <Link to="/blog" className="tf-article-back-button">
          ← Back to Journal
        </Link>
      </main>
    );
  }

  const relatedArticles = blogData
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <main className="tf-article">
      <div className="tf-article-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/blog">Journal</Link>
        <span>/</span>
        <span>{article.category}</span>
      </div>

      <header className="tf-article-header">
        <span className="tf-blog-eyebrow">
          <span></span> {article.category}
        </span>

        <h1>{article.title}</h1>
        <p className="tf-article-description">{article.description}</p>

        <div className="tf-article-meta">
          <span>TEARFLOW EDITORIAL</span>
          <span>{article.read}</span>
        </div>
      </header>

      <div className="tf-article-cover">
        <ArticleVisual type={article.visual} />
      </div>

      <div className="tf-article-layout">
        <aside className="tf-article-sidebar">
          <span>IN THIS ARTICLE</span>
          <a href="#introduction">Introduction</a>
          {article.sections.map((section, index) => (
            <a href={`#section-${index}`} key={section.heading}>
              {section.heading}
            </a>
          ))}
          <a href="#takeaways">Key Takeaways</a>
        </aside>

        <article className="tf-article-body">
          <section id="introduction">
            <span className="tf-article-section-label">01 / INTRODUCTION</span>
            <p className="tf-article-intro">{article.intro}</p>
          </section>

          {article.sections.map((section, index) => (
            <section
              id={`section-${index}`}
              className="tf-article-section"
              key={section.heading}
            >
              <span className="tf-article-section-label">
                0{index + 2} / INSIGHT
              </span>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
            </section>
          ))}

          <section id="takeaways" className="tf-article-takeaways">
            <span className="tf-article-section-label">
              05 / KEY TAKEAWAYS
            </span>
            <h2>What to remember.</h2>
            <ul>
              {article.takeaway.map((point, index) => (
                <li key={index}>
                  <span>✦</span>
                  {point}
                </li>
              ))}
            </ul>
          </section>

          <div className="tf-article-end">
            <span>END OF ARTICLE</span>
            <div></div>
          </div>
        </article>
      </div>

      <section className="tf-article-related">
        <div className="tf-article-related-heading">
          <div>
            <span className="tf-blog-eyebrow">KEEP EXPLORING</span>
            <h2>Related <span>articles.</span></h2>
          </div>
          <Link to="/blog">View All Articles ↗</Link>
        </div>

        <div className="tf-article-related-grid">
          {relatedArticles.map((item) => (
            <Link
              to={`/blog/${item.slug}`}
              className="tf-article-related-card"
              key={item.slug}
            >
              <ArticleVisual type={item.visual} />
              <span>{item.category}</span>
              <h3>{item.title}</h3>
              <p>Read Article ↗</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="tf-article-bottom-cta">
        <div>
          <span className="tf-blog-eyebrow">HAVE AN IDEA?</span>
          <h2>Let's build something meaningful.</h2>
        </div>
        <Link to="/contact">Start a Conversation ↗</Link>
      </section>
    </main>
  );
}

export default BlogDetails;
