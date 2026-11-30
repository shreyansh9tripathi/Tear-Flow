
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="tf-footer">
      <div className="tf-footer-main">
        <div>
          <h2 className="tf-footer-logo">
            Tear<span>Flow</span>
          </h2>
          <p>
            We build innovative software, automate workflows
            and craft digital experiences that grow with you.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Our Services</h3>
          <Link to="/services">Web Development</Link>
          <Link to="/services">Custom Software</Link>
          <Link to="/services">Business Automation</Link>
          <Link to="/services">AI Solutions</Link>
        </div>
      </div>

      <div className="tf-footer-bottom">
        © 2026 TearFlow. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
