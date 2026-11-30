
import { useState } from "react";
import { Link } from "react-router-dom";

const articles = [
  {
    id: 1,
    category: "WEB DEVELOPMENT",
    title: "Building Digital Experiences That Actually Matter",
    description:
      "A look at how thoughtful design, useful functionality and the right technology come together to create meaningful digital products.",
    date: "EDITORIAL",
    read: "6 MIN READ",
    slug: "building-digital-experiences",
    visual: "web",
    featured: true,
  },
  {
    id: 2,
    category: "AUTOMATION",
    title: "Why Businesses Are Moving Towards Automation",
    description:
      "Explore how automating repetitive workflows can help businesses improve their everyday operations.",
    date: "INSIGHTS",
    read: "5 MIN READ",
    slug: "business-automation",
    visual: "automation",
  },
  {
    id: 3,
    category: "UI / UX DESIGN",
    title: "The Role of Simplicity in Modern UI Design",
    description:
      "Understand why clarity, consistency and usability matter more than unnecessary visual complexity.",
    date: "DESIGN",
    read: "4 MIN READ",
    slug: "simplicity-in-ui-design",
    visual: "design",
  },
  {
    id: 4,
    category: "TECHNOLOGY",
    title: "Choosing the Right Technology for Your Project",
    description:
      "A practical perspective on selecting technologies according to project needs rather than trends.",
    date: "TECH",
    read: "7 MIN READ",
    slug: "choosing-right-technology",
    visual: "technology",
  },
  {
    id: 5,
    category: "BUSINESS",
    title: "Turning Business Ideas Into Digital Products",
    description:
      "From understanding a problem to planning a solution, explore the early stages of product development.",
    date: "BUSINESS",
    read: "5 MIN READ",
    slug: "business-ideas-to-products",
    visual: "business",
  },
  {
    id: 6,
    category: "DEVELOPMENT",
    title: "Why Every Project Needs a Clear Development Process",
    description:
      "Discover how structured planning, testing and refinement contribute to better software projects.",
    date: "DEVELOPMENT",
    read: "6 MIN READ",
    slug: "clear-development-process",
    visual: "development",
  },
];

function BlogVisual({ type }) {
  return (
    <div className={`tf-blog-visual visual-${type}`}>
      {type === "web" && (
        <div className="tf-blog-web-window">
          <div className="tf-blog-window-top">
            <i></i><i></i><i></i>
          </div>
          <div className="tf-blog-window-content">
            <div className="tf-blog-window-sidebar"></div>
            <div className="tf-blog-window-main">
              <span></span><span></span><span></span>
              <div className="tf-blog-window-block"></div>
            </div>
          </div>
        </div>
      )}

      {type === "automation" && (
        <div className="tf-blog-flow">
          <span>INPUT</span>
          <i>→</i>
          <span className="flow-center">PROCESS</span>
          <i>→</i>
          <span>OUTPUT</span>
        </div>
      )}

      {type === "design" && (
        <div className="tf-blog-design-art">
          <div className="design-circle"></div>
          <div className="design-square"></div>
          <div className="design-line"></div>
        </div>
      )}

      {type === "technology" && (
        <div className="tf-blog-tech-art">
          <div className="tech-orbit"></div>
          <div className="tech-core">{"</>"}</div>
          <span className="tech-node node-a"></span>
          <span className="tech-node node-b"></span>
          <span className="tech-node node-c"></span>
        </div>
      )}

      {type === "business" && (
        <div className="tf-blog-business-art">
          <div className="business-bar bar-a"></div>
          <div className="business-bar bar-b"></div>
          <div className="business-bar bar-c"></div>
          <div className="business-line"></div>
        </div>
      )}

      {type === "development" && (
        <div className="tf-blog-code-art">
          <span>{"<div>"}</span>
          <span className="code-indent">{"<build>"}</span>
          <span className="code-indent">{"<create />"}</span>
          <span>{"</div>"}</span>
        </div>
      )}

      <span className="tf-blog-visual-label">TEARFLOW / JOURNAL</span>
    </div>
  );
}

function Blog() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = [
    "ALL",
    "WEB DEVELOPMENT",
    "AUTOMATION",
    "UI / UX DESIGN",
    "TECHNOLOGY",
    "BUSINESS",
    "DEVELOPMENT",
  ];

  const featured = articles[0];

  const filteredArticles =
    activeCategory === "ALL"
      ? articles.filter((article) => !article.featured)
      : articles.filter(
          (article) =>
            article.category === activeCategory && !article.featured
        );

  return (
    <main className="tf-blog">
      <section className="tf-blog-hero">
        <div className="tf-blog-hero-content">
          <span className="tf-blog-eyebrow">
            <span></span> THE TEARFLOW JOURNAL
          </span>

          <h1>
            Ideas worth
            <br />
            <span>exploring.</span>
          </h1>

          <p>
            Thoughts, insights and perspectives on technology,
            design, development and the ideas shaping tomorrow.
          </p>
        </div>

        <div className="tf-blog-hero-art">
          <div className="tf-blog-hero-glow"></div>
          <div className="tf-blog-hero-ring hero-ring-one"></div>
          <div className="tf-blog-hero-ring hero-ring-two"></div>
          <div className="tf-blog-hero-book">
            <span>TF.</span>
            <div></div>
            <small>IDEAS INTO IMPACT</small>
          </div>
          <span className="blog-art-word word-one">THINK</span>
          <span className="blog-art-word word-two">EXPLORE</span>
        </div>
      </section>

      <section className="tf-blog-featured">
        <div className="tf-blog-featured-heading">
          <span className="tf-blog-eyebrow">EDITOR'S PICK</span>
          <span className="tf-blog-featured-count">01 / FEATURED ARTICLE</span>
        </div>

        <div className="tf-blog-featured-card">
          <div className="tf-blog-featured-visual">
            <BlogVisual type={featured.visual} />
          </div>

          <div className="tf-blog-featured-content">
            <span className="tf-blog-category">{featured.category}</span>
            <h2>{featured.title}</h2>
            <p>{featured.description}</p>

            <div className="tf-blog-meta">
              <span>{featured.date}</span>
              <span>{featured.read}</span>
            </div>

            <Link
              to={`/blog/${featured.slug}`}
              className="tf-blog-read-link"
            >
              Read Article <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="tf-blog-library">
        <div className="tf-blog-library-heading">
          <div>
            <span className="tf-blog-eyebrow">EXPLORE OUR THINKING</span>
            <h2>
              Latest <span>articles.</span>
            </h2>
          </div>
          <p>Perspectives to help you think, build and grow.</p>
        </div>

        <div className="tf-blog-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`tf-blog-filter ${
                activeCategory === category ? "active" : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="tf-blog-grid">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article, index) => (
              <article className="tf-blog-card" key={article.id}>
                <Link
                  to={`/blog/${article.slug}`}
                  className="tf-blog-card-visual-link"
                >
                  <BlogVisual type={article.visual} />
                </Link>

                <div className="tf-blog-card-content">
                  <div className="tf-blog-card-top">
                    <span className="tf-blog-category">
                      {article.category}
                    </span>
                    <span className="tf-blog-card-number">
                      0{index + 2}
                    </span>
                  </div>

                  <Link to={`/blog/${article.slug}`}>
                    <h3>{article.title}</h3>
                  </Link>

                  <p>{article.description}</p>

                  <div className="tf-blog-card-bottom">
                    <span>{article.read}</span>
                    <Link to={`/blog/${article.slug}`}>
                      Read More ↗
                    </Link>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="tf-blog-empty">
              <span>✳</span>
              <h3>More articles coming soon.</h3>
              <p>We're working on more ideas to share with you.</p>
            </div>
          )}
        </div>
      </section>

      <section className="tf-blog-newsletter">
        <div>
          <span className="tf-blog-eyebrow">STAY CURIOUS</span>
          <h2>
            Good ideas deserve
            <br />
            <span>to be shared.</span>
          </h2>
          <p>
            Explore our work and get in touch to discuss your next
            digital idea.
          </p>
        </div>

        <Link to="/contact" className="tf-blog-newsletter-button">
          Start a Conversation <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Blog;
