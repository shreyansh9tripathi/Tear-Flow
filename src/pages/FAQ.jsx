
import { useState } from "react";
import { Link } from "react-router-dom";

const faqData = [
  {
    category: "GENERAL",
    questions: [
      {
        q: "What is TearFlow?",
        a: "TearFlow is a digital solutions and development initiative focused on building websites, software solutions and business automation systems.",
      },
      {
        q: "What services does TearFlow provide?",
        a: "We work across web development, custom software, business automation, AI-based solutions and digital experiences.",
      },
      {
        q: "Who can work with TearFlow?",
        a: "Startups, small businesses, educational institutions and organizations looking for digital solutions can get in touch with us.",
      },
      {
        q: "Can I discuss an idea before starting a project?",
        a: "Absolutely. You can contact us to discuss your idea, requirements and possible approaches before deciding on a project.",
      },
    ],
  },
  {
    category: "PROJECTS & DEVELOPMENT",
    questions: [
      {
        q: "What kind of projects can you build?",
        a: "Projects may include business websites, web applications, management systems, e-commerce platforms, automation workflows and custom software.",
      },
      {
        q: "Can you build a custom solution for my business?",
        a: "Yes. We can discuss your business workflow and requirements to understand what kind of custom digital solution may be suitable.",
      },
      {
        q: "Will I be able to suggest changes during development?",
        a: "Project requirements and review points can be discussed before development. Feedback can be incorporated according to the agreed scope.",
      },
      {
        q: "Do you provide support after project delivery?",
        a: "Post-delivery support and future improvements can be discussed as part of the project agreement.",
      },
    ],
  },
  {
    category: "PRICING & TIMELINE",
    questions: [
      {
        q: "How much does a project cost?",
        a: "Pricing depends on project complexity, features, technology and requirements. Share your project details through our Get a Quote page for a discussion.",
      },
      {
        q: "How long does development take?",
        a: "The timeline depends on the scope and complexity of the project. We discuss expected milestones after understanding the requirements.",
      },
      {
        q: "Can I start with a limited budget?",
        a: "You can share your available budget and priorities. We can discuss a practical starting scope based on your requirements.",
      },
    ],
  },
  {
    category: "GETTING STARTED",
    questions: [
      {
        q: "How do I start a project with TearFlow?",
        a: "You can contact us directly or submit your requirements using the Get a Quote form. We can then discuss the next steps.",
      },
      {
        q: "What information should I provide?",
        a: "A brief description of your idea, the problem you want to solve, important features, budget and expected timeline are useful starting points.",
      },
      {
        q: "What if I only have an idea and no technical knowledge?",
        a: "That's completely fine. Explain your idea in simple words and we can discuss possible technical approaches together.",
      },
    ],
  },
];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [openQuestion, setOpenQuestion] = useState("GENERAL-0");

  const categories = [
    "ALL",
    "GENERAL",
    "PROJECTS & DEVELOPMENT",
    "PRICING & TIMELINE",
    "GETTING STARTED",
  ];

  const visibleGroups =
    activeCategory === "ALL"
      ? faqData
      : faqData.filter((group) => group.category === activeCategory);

  function toggleQuestion(id) {
    setOpenQuestion(openQuestion === id ? null : id);
  }

  return (
    <main className="tf-faq">
      <section className="tf-faq-hero">
        <div className="tf-faq-hero-content">
          <span className="tf-faq-eyebrow">
            <span></span> FREQUENTLY ASKED QUESTIONS
          </span>

          <h1>
            Questions?
            <br />
            <span>We've got answers.</span>
          </h1>

          <p>
            Everything you might want to know before starting
            a project with TearFlow. Can't find what you're
            looking for? Just reach out.
          </p>

          <Link to="/contact" className="tf-faq-hero-link">
            Ask us directly <span>↗</span>
          </Link>
        </div>

        <div className="tf-faq-hero-art">
          <div className="tf-faq-art-glow"></div>
          <div className="tf-faq-art-ring faq-ring-one"></div>
          <div className="tf-faq-art-ring faq-ring-two"></div>
          <div className="tf-faq-question-mark">?</div>
          <div className="tf-faq-art-tag tag-one">ASK</div>
          <div className="tf-faq-art-tag tag-two">LEARN</div>
          <div className="tf-faq-art-tag tag-three">CREATE</div>
        </div>
      </section>

      <section className="tf-faq-content">
        <div className="tf-faq-content-heading">
          <span className="tf-faq-eyebrow">HELP CENTER</span>
          <h2>
            Find what you're
            <br />
            <span>looking for.</span>
          </h2>
          <p>Browse questions by category or explore all topics below.</p>
        </div>

        <div className="tf-faq-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`tf-faq-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => {
                setActiveCategory(category);
                setOpenQuestion(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="tf-faq-groups">
          {visibleGroups.map((group) => (
            <div className="tf-faq-group" key={group.category}>
              <div className="tf-faq-group-heading">
                <span></span>
                {group.category}
              </div>

              <div className="tf-faq-list">
                {group.questions.map((item, index) => {
                  const id = `${group.category}-${index}`;
                  const isOpen = openQuestion === id;

                  return (
                    <article
                      className={`tf-faq-item ${isOpen ? "is-open" : ""}`}
                      key={id}
                    >
                      <button
                        type="button"
                        className="tf-faq-question"
                        onClick={() => toggleQuestion(id)}
                        aria-expanded={isOpen}
                      >
                        <span>{item.q}</span>
                        <span className="tf-faq-toggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="tf-faq-answer">
                          <p>{item.a}</p>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="tf-faq-bottom">
        <div className="tf-faq-bottom-icon">✳</div>
        <span className="tf-faq-eyebrow">STILL HAVE QUESTIONS?</span>
        <h2>
          Let's make things
          <br />
          <span>clear together.</span>
        </h2>
        <p>Tell us what's on your mind. We're happy to discuss your idea.</p>
        <Link to="/contact" className="tf-faq-bottom-button">
          Get in Touch <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default FAQ;
