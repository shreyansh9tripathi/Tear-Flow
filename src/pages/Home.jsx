
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="tf-home">

      {/* HERO SECTION */}
      <section className="tf-hero">

        <div className="tf-hero-content">
          <div className="tf-eyebrow">
            <span className="tf-status-dot"></span>
            DIGITAL INNOVATION STUDIO
          </div>

          <h1>
            Transforming
            <br />
            Visions Into
            <br />
            <span className="tf-gradient-text">
              Digital Reality.
            </span>
          </h1>

          <p className="tf-hero-description">
            We build innovative software, automate workflows,
            and craft digital experiences that help businesses
            move forward.
          </p>

          <div className="tf-hero-actions">
            <Link to="/quote" className="tf-primary-btn">
              Start a Project <span>↗</span>
            </Link>

            <Link to="/projects" className="tf-secondary-btn">
              Explore Work <span>↗</span>
            </Link>
          </div>

          <div className="tf-hero-note">
            <span>✦</span>
            Turning ambitious ideas into meaningful technology.
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="tf-hero-art">
          <div className="tf-orbit-glow"></div>

          <div className="tf-orbit tf-orbit-one"></div>
          <div className="tf-orbit tf-orbit-two"></div>
          <div className="tf-orbit tf-orbit-three"></div>

          <div className="tf-orbit-core">
            
<div className="tf-orbit-core">
  <svg viewBox="0 0 200 200" fill="none">
    <defs>
      {/* Premium glass droplet */}
      <linearGradient id="tfDropFill" x1="45" y1="25" x2="155" y2="175">
        <stop offset="0" stopColor="#DCC5FF" stopOpacity=".42" />
        <stop offset=".35" stopColor="#9254D9" stopOpacity=".24" />
        <stop offset=".75" stopColor="#54218C" stopOpacity=".32" />
        <stop offset="1" stopColor="#24103E" stopOpacity=".65" />
      </linearGradient>

      <linearGradient id="tfDropEdge" x1="45" y1="25" x2="155" y2="175">
        <stop stopColor="#F1DEFF" />
        <stop offset=".42" stopColor="#B77AFF" />
        <stop offset="1" stopColor="#7040B4" />
      </linearGradient>

      {/* 3D heartbeat gradients */}
      <linearGradient id="tfBeatGradient" x1="55" y1="80" x2="145" y2="135">
        <stop stopColor="#FFFFFF" />
        <stop offset=".35" stopColor="#E7CCFF" />
        <stop offset=".7" stopColor="#B77AFF" />
        <stop offset="1" stopColor="#7541B8" />
      </linearGradient>

      <linearGradient id="tfBeatShadow" x1="60" y1="105" x2="140" y2="140">
        <stop stopColor="#713BAF" />
        <stop offset="1" stopColor="#30134F" />
      </linearGradient>

      <filter id="tfDropGlow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="5" />
      </filter>

      <filter id="tfBeatGlow" x="-50%" y="-100%" width="200%" height="300%">
        <feGaussianBlur stdDeviation="3" />
      </filter>

      <linearGradient id="tfGlassShine" x1="55" y1="45" x2="90" y2="115">
        <stop stopColor="#FFFFFF" stopOpacity=".5" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Droplet outer glow */}
    <path
      d="M100 17 C78 48 48 76 48 111 A52 52 0 0 0 152 111 C152 76 122 48 100 17Z"
      stroke="#B77AFF"
      strokeWidth="8"
      opacity=".25"
      filter="url(#tfDropGlow)"
    />

    {/* Droplet glass body */}
    <path
      d="M100 17 C78 48 48 76 48 111 A52 52 0 0 0 152 111 C152 76 122 48 100 17Z"
      fill="url(#tfDropFill)"
      stroke="url(#tfDropEdge)"
      strokeWidth="3.2"
    />

    {/* Glass reflection */}
    <path
      d="M99 28 C79 55 59 82 59 109"
      stroke="url(#tfGlassShine)"
      strokeWidth="3"
      strokeLinecap="round"
      opacity=".8"
    />

    <path
      d="M57 116 C59 143 76 159 96 161"
      stroke="#DCC5FF"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity=".25"
    />



{/* Thin live heartbeat line */}
<path
  d="M62 108 H83 L94 94 L105 122 L117 103 H140"
  stroke="#af93d1"
  strokeWidth="1.5"
  strokeLinecap="round"
  strokeLinejoin="round"
  fill="none"
  pathLength="100"
  strokeDasharray="32 68"
  className="tf-heartbeat-live"
/>


    {/* Main raised heartbeat line */}
    <path
      d="M62 107 H83 L94 85 L106 131 L119 102 H140"
      stroke="url(#tfBeatGradient)"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Fine highlight */}
    <path
      d="M63 105 H82 L94 83"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity=".65"
    />
  </svg>
</div>

          </div>

          <div className="tf-floating-label tf-label-top">
            <span className="tf-label-icon">✦</span>
            <div>
              <strong>Creative Thinking</strong>
              <small>Ideas without limits</small>
            </div>
          </div>

          <div className="tf-floating-label tf-label-bottom">
            <span className="tf-label-icon">⌘</span>
            <div>
              <strong>Smart Technology</strong>
              <small>Built for tomorrow</small>
            </div>
          </div>

          <div className="tf-art-caption">
            <span>01 / 04</span>
            <span>INNOVATION IN MOTION</span>
          </div>
        </div>

      </section>

      {/* SERVICE STRIP */}
      <section className="tf-service-strip">
        <div className="tf-strip-heading">
          <span>WHAT WE DO</span>
          <p>Technology with purpose. Design with direction.</p>
        </div>

        <div className="tf-strip-items">
          <div className="tf-strip-item">
            <span>01</span>
            <strong>Web Development</strong>
          </div>

          <div className="tf-strip-item">
            <span>02</span>
            <strong>Custom Software</strong>
          </div>

          <div className="tf-strip-item">
            <span>03</span>
            <strong>Automation</strong>
          </div>

          <div className="tf-strip-item">
            <span>04</span>
            <strong>AI Solutions</strong>
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="tf-intro-section">
        <div className="tf-intro-left">
          <span className="tf-section-label">BEYOND THE ORDINARY</span>
          <h2>
            Technology should
            <br />
            <span className="tf-gradient-text">move you forward.</span>
          </h2>
        </div>

        <div className="tf-intro-right">
          <p>
            Every great solution starts with an idea.
            We bring creativity, technology and practical
            thinking together to turn that idea into
            something real.
          </p>

          <Link to="/about" className="tf-text-link">
            Discover TearFlow <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="tf-home-cta">
        <div>
          <span className="tf-section-label">HAVE AN IDEA?</span>
          <h2>
            Let's build something
            <span className="tf-gradient-text"> meaningful.</span>
          </h2>
          <p>Your next digital journey can start with one conversation.</p>
        </div>

        <Link to="/quote" className="tf-primary-btn">
          Let's Talk <span>↗</span>
        </Link>
      </section>

    </main>
  );
}

export default Home;
