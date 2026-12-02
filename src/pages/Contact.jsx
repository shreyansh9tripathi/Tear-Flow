
import { useState } from "react";
import { Link } from "react-router-dom";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const mailSubject = encodeURIComponent(form.subject || "Project Inquiry");
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );

    window.location.href =
      `mailto:team.tearflow@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    setSubmitted(true);
  }

  return (
    <main className="tf-contact">
      <section className="tf-contact-hero">
        <div className="tf-contact-heading">
          <span className="tf-contact-eyebrow">
            <span></span> GET IN TOUCH
          </span>

          <h1>
            Let's start a
            <br />
            <span>conversation.</span>
          </h1>

          <p>
            Have an idea, a challenge or a project in mind?
            We'd love to hear about it. Tell us what you're
            thinking and let's explore what's possible.
          </p>
        </div>

        <div className="tf-contact-hero-decoration">
          <div className="tf-contact-glow"></div>
          <div className="tf-contact-ring ring-a"></div>
          <div className="tf-contact-ring ring-b"></div>
          <div className="tf-contact-ring ring-c"></div>
          <div className="tf-contact-center">
            <span>TF</span>
            <small>LET'S CONNECT</small>
          </div>
          <div className="tf-contact-floating float-a">IDEAS</div>
          <div className="tf-contact-floating float-b">COLLABORATE</div>
          <div className="tf-contact-floating float-c">CREATE</div>
        </div>
      </section>

      <section className="tf-contact-content">
        <div className="tf-contact-info">
          <span className="tf-contact-eyebrow">CONTACT DETAILS</span>
          <h2>
            We'd love to
            <br />
            hear from you.
          </h2>

          <p className="tf-contact-info-description">
            Whether you need a website, custom software or
            business automation, let's discuss your next step.
          </p>

          <div className="tf-contact-info-list">
            <div className="tf-contact-info-item">
              <div className="tf-contact-info-icon">✉</div>
              <div>
                <small>EMAIL US</small>
                <a href="mailto:team.tearflow@gmail.com">
                  team.tearflow@gmail.com
                </a>
              </div>
            </div>

            <div className="tf-contact-info-item">
              <div className="tf-contact-info-icon">⌖</div>
              <div>
                <small>OUR LOCATION</small>
                <p>India</p>
              </div>
            </div>

            <div className="tf-contact-info-item">
              <div className="tf-contact-info-icon">↗</div>
              <div>
                <small>PROJECT INQUIRIES</small>
                <p>Websites · Software · Automation</p>
              </div>
            </div>
          </div>

          <div className="tf-contact-note">
            <span className="tf-contact-note-dot"></span>
            <p>Have a project in mind? Let's make it happen.</p>
          </div>
        </div>

        <div className="tf-contact-form-wrapper">
          <div className="tf-contact-form-heading">
            <span>01 / SEND A MESSAGE</span>
            <h2>Tell us about your idea.</h2>
            <p>Fill in the details below and start the conversation.</p>
          </div>

          <form className="tf-contact-form" onSubmit={handleSubmit}>
            <div className="tf-contact-form-row">
              <label>
                YOUR NAME
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                EMAIL ADDRESS
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <label>
              SUBJECT
              <input
                type="text"
                name="subject"
                placeholder="What would you like to discuss?"
                value={form.subject}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              YOUR MESSAGE
              <textarea
                name="message"
                placeholder="Tell us a little about your project, idea or requirements..."
                value={form.message}
                onChange={handleChange}
                required
              />
            </label>

            <button type="submit" className="tf-contact-submit">
              Send Message <span>↗</span>
            </button>

            {submitted && (
              <p className="tf-contact-success">
                Your email app should open with your message.
                Please send it from there.
              </p>
            )}

            <p className="tf-contact-form-footnote">
              Your information will only be used to respond to your inquiry.
            </p>
          </form>
        </div>
      </section>

      <section className="tf-contact-bottom">
        <div>
          <span className="tf-contact-eyebrow">NEXT STEP</span>
          <h2>
            Have a detailed project
            <br />
            <span>in mind?</span>
          </h2>
          <p>Share your requirements with us through a project brief.</p>
        </div>

        <Link to="/quote" className="tf-contact-submit tf-contact-quote">
          Get a Project Quote <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Contact;
