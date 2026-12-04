
import { Link } from "react-router-dom";

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Industries", "/industries"],
  ["Process", "/process"],
  ["Blog", "/blog"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
["Admin Portal", "/admin/login"]
];

function Navbar() {
  return (
    <nav className="tf-navbar">
      
<Link to="/" className="tf-logo">
  <svg
    className="tf-logo-drop"
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <linearGradient id="tearLogoGradient" x1="8" y1="5" x2="48" y2="52">
        <stop stopColor="#C4A5FF" />
        <stop offset="1" stopColor="#7950AA" />
      </linearGradient>
    </defs>

    <path
      d="M28 4 C20 17 9 27 9 38 A19 19 0 0 0 47 38 C47 27 36 17 28 4Z"
      stroke="url(#tearLogoGradient)"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />

    <path
      d="M13 36 H22 L26 27 L31 45 L36 34 H43"
      stroke="#D8C5FF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>

  <span className="tf-logo-text">
    Tear<span>Flow</span>
  </span>
</Link>


      <div className="tf-links">
        {navItems.map(([name, path]) => (
          <Link key={path} to={path}>
            {name}
          </Link>
        ))}
      </div>

      <Link to="/quote" className="btn">
        Get a Quote ↗
      </Link>
    </nav>
  );
}

export default Navbar;
