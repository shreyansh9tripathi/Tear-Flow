
import { useState } from "react";
import { Link } from "react-router-dom";
import { apiUrl } from "../lib/api";

function GetQuote() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    timeline: "",
    details: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSubmitted(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);

    try {
      const response = await fetch(apiUrl("/api/quotes"), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || "Could not save quote request"
        );
      }

      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        company: "",
        projectType: "",
        budget: "",
        timeline: "",
        details: "",
      });

      console.log("Saved inquiry ID:", data.id);
    } catch (error) {
      console.error("Submission error:", error);
      alert(
        "Inquiry save nahi hui. Backend server check karo."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="tf-quote">
      <section className="tf-quote-hero">
        <div className="tf-quote-hero-content">
          <span className="tf-quote-eyebrow">
            <span></span> PROJECT INQUIRY
          </span>

          <h1>
            Let's build
            <br />
            something <span>great.</span>
          </h1>

          <p>
            Every great project begins with a conversation.
            Share your idea, tell us what you need and let's
            explore how we can bring it to life.
          </p>

          <div className="tf-quote-trust">
            <div className="tf-quote-trust-item">
              <span>01</span>
              <p>Tell us your idea</p>
            </div>

            <div className="tf-quote-trust-item">
              <span>02</span>
              <p>Share requirements</p>
            </div>

            <div className="tf-quote-trust-item">
              <span>03</span>
              <p>Start planning</p>
            </div>
          </div>
        </div>

        <div className="tf-quote-hero-visual">
          <div className="tf-quote-visual-glow"></div>
          <div className="tf-quote-visual-ring qr-one"></div>
          <div className="tf-quote-visual-ring qr-two"></div>

          <div className="tf-quote-visual-card">
            <span>PROJECT BRIEF</span>
            <div className="tf-quote-visual-line wide"></div>
            <div className="tf-quote-visual-line"></div>
            <div className="tf-quote-visual-line short"></div>
            <div className="tf-quote-visual-divider"></div>

            <div className="tf-quote-visual-bottom">
              <span>YOUR IDEA</span>
              <span>↗</span>
            </div>
          </div>

          <div className="tf-quote-visual-label">
            IDEA → EXECUTION
          </div>
        </div>
      </section>

      <section className="tf-quote-main">
        <div className="tf-quote-form-intro">
          <span className="tf-quote-eyebrow">
            LET'S GET STARTED
          </span>

          <h2>
            Tell us about
            <br />
            your <span>project.</span>
          </h2>

          <p>
            A few details will help us understand your vision
            and prepare a more relevant project discussion.
          </p>

          <div className="tf-quote-side-note">
            <span>✳</span>
            <p>
              Not sure about every detail yet? That's okay.
              Start with what you know.
            </p>
          </div>
        </div>

        <div className="tf-quote-form-card">
          <div className="tf-quote-form-top">
            <div>
              <span>01 — PROJECT DETAILS</span>
              <h2>Project inquiry form</h2>
            </div>

            <span className="tf-quote-required">
              * Required fields
            </span>
          </div>

          <form
            className="tf-quote-form"
            onSubmit={handleSubmit}
          >
            <div className="tf-quote-section-label">
              <span>01</span> YOUR INFORMATION
            </div>

            <div className="tf-quote-fields">
              <label>
                FULL NAME *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                EMAIL ADDRESS *
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label className="full-field">
                COMPANY / ORGANIZATION
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                  placeholder="Your company name (optional)"
                />
              </label>
            </div>

            <div className="tf-quote-section-label">
              <span>02</span> PROJECT REQUIREMENTS
            </div>

            <label className="full-field">
              WHAT DO YOU NEED? *
              <select
                name="projectType"
                value={form.projectType}
                onChange={handleChange}
                required
              >
                <option value="">Select project type</option>
                <option value="Website Development">
                  Website Development
                </option>
                <option value="Web Application">
                  Web Application
                </option>
                <option value="Custom Software">
                  Custom Software
                </option>
                <option value="Business Automation">
                  Business Automation
                </option>
                <option value="AI Solutions">AI Solutions</option>
                <option value="E-commerce">E-commerce</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <div className="tf-quote-section-label">
              <span>03</span> BUDGET & TIMELINE
            </div>

            <div className="tf-quote-fields">
              <label>
                ESTIMATED BUDGET
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                >
                  <option value="">Select your budget</option>
                  <option value="Below ₹10,000">
                    Below ₹10,000
                  </option>
                  <option value="₹10,000 – ₹25,000">
                    ₹10,000 – ₹25,000
                  </option>
                  <option value="₹25,000 – ₹50,000">
                    ₹25,000 – ₹50,000
                  </option>
                  <option value="₹50,000 – ₹1,00,000">
                    ₹50,000 – ₹1,00,000
                  </option>
                  <option value="Above ₹1,00,000">
                    Above ₹1,00,000
                  </option>
                  <option value="Not decided yet">
                    Not decided yet
                  </option>
                </select>
              </label>

              <label>
                EXPECTED TIMELINE
                <select
                  name="timeline"
                  value={form.timeline}
                  onChange={handleChange}
                >
                  <option value="">Select timeline</option>
                  <option value="As soon as possible">
                    As soon as possible
                  </option>
                  <option value="Within 2–4 weeks">
                    Within 2–4 weeks
                  </option>
                  <option value="Within 1–2 months">
                    Within 1–2 months
                  </option>
                  <option value="Within 3 months">
                    Within 3 months
                  </option>
                  <option value="Flexible">Flexible</option>
                </select>
              </label>
            </div>

            <div className="tf-quote-section-label">
              <span>04</span> YOUR VISION
            </div>

            <label className="full-field">
              PROJECT DESCRIPTION *
              <textarea
                name="details"
                value={form.details}
                onChange={handleChange}
                placeholder="Describe your idea, goals, required features or the problem you want to solve..."
                required
              />
            </label>

            <div className="tf-quote-submit-area">
              <p>
                By submitting this form, you agree to be contacted
                about your project inquiry.
              </p>

              <button
                type="submit"
                className="tf-quote-submit"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : "Submit Project Inquiry"}
                <span>↗</span>
              </button>
            </div>

            {submitted && (
              <p className="tf-quote-success">
                Your project inquiry has been submitted
                successfully! Our team will contact you soon.
              </p>
            )}
          </form>
        </div>
      </section>

      <section className="tf-quote-bottom">
        <span>HAVE QUESTIONS BEFORE STARTING?</span>
        <h2>Let's talk through your idea.</h2>
        <p>
          Not ready to submit a project brief? Get in touch
          with us first.
        </p>

        <Link to="/contact#contact-form" className="tf-quote-contact-link">
          Contact TearFlow <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default GetQuote;
