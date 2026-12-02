
import { useState } from "react";
import { Link } from "react-router-dom";

const menuItems = [
  { label: "Overview", icon: "▦", id: "overview" },
  { label: "Projects", icon: "◈", id: "projects" },
  { label: "Enquiries", icon: "✉", id: "enquiries" },
  { label: "Blog Posts", icon: "▤", id: "blog" },
  { label: "Settings", icon: "⚙", id: "settings" },
 { label: "Add Client", icon: "+", id: "clients" },
];

const demoProjects = [
  {
    name: "Smart Coaching Management",
    category: "Software",
    status: "Concept",
    color: "purple",
  },
  {
    name: "Restaurant QR Ordering",
    category: "Web Development",
    status: "Concept",
    color: "blue",
  },
  {
    name: "Certificate Verification",
    category: "Software",
    status: "Prototype",
    color: "pink",
  },
  {
    name: "E-commerce Platform",
    category: "Web Development",
    status: "Concept",
    color: "orange",
  },
];

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeItem = menuItems.find((item) => item.id === activeMenu);

  return (
    <main className="tf-admin">
      <aside className={`tf-admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <Link to="/" className="tf-admin-brand">
          <span className="tf-admin-brand-icon">✦</span>
          <span>TearFlow</span>
          <small>ADMIN</small>
        </Link>

        <div className="tf-admin-workspace">
          <div className="tf-admin-workspace-icon">T</div>
          <div>
            <strong>TearFlow Studio</strong>
            <span>Workspace</span>
          </div>
          <span className="tf-admin-workspace-arrow">⌄</span>
        </div>

        <div className="tf-admin-menu-label">WORKSPACE</div>

        <nav className="tf-admin-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activeMenu === item.id ? "active" : ""}
              onClick={() => {
                setActiveMenu(item.id);
                setSidebarOpen(false);
              }}
            >
              <span className="tf-admin-menu-icon">{item.icon}</span>
              {item.label}
              {item.id === "enquiries" && (
                <span className="tf-admin-menu-dot"></span>
              )}
            </button>
          ))}
        </nav>

        <div className="tf-admin-sidebar-bottom">
          <div className="tf-admin-help">
            <span>✳</span>
            <strong>Need assistance?</strong>
            <p>Manage your workspace and website content.</p>
            <Link to="/contact">Contact Support ↗</Link>
          </div>

          <Link to="/" className="tf-admin-back-site">
            <span>↗</span> Back to Website
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <button
          className="tf-admin-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      <section className="tf-admin-main">
        <header className="tf-admin-topbar">
          <div className="tf-admin-top-left">
            <button
              className="tf-admin-mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              ☰
            </button>

            <div>
              <span className="tf-admin-breadcrumb">
                Workspace / <strong>{activeItem?.label}</strong>
              </span>
              <h1>{activeItem?.label}</h1>
            </div>
          </div>

          <div className="tf-admin-top-right">
            <span className="tf-admin-environment">
              <i></i> DEMO ENVIRONMENT
            </span>
            <div className="tf-admin-avatar">TF</div>
          </div>
        </header>

        {activeMenu === "overview" && (
          <div className="tf-admin-content">
            <section className="tf-admin-welcome">
              <div>
                <span className="tf-admin-eyebrow">YOUR WORKSPACE</span>
                <h2>
                  Welcome to your
                  <br />
                  <span>control centre.</span>
                </h2>
                <p>
                  A central place to organise your website content
                  and keep track of your workspace.
                </p>
                <Link to="/projects" className="tf-admin-primary-btn">
                  Explore Website <span>↗</span>
                </Link>
              </div>

              <div className="tf-admin-welcome-art">
                <div className="tf-admin-art-orbit"></div>
                <div className="tf-admin-art-core">TF.</div>
                <span className="tf-admin-art-tag">DIGITAL WORKSPACE</span>
              </div>
            </section>

            <section className="tf-admin-stats">
              <div className="tf-admin-stat-card">
                <div className="tf-admin-stat-top">
                  <span>PROJECTS</span>
                  <i>◈</i>
                </div>
                <strong>04</strong>
                <p>Sample portfolio entries</p>
              </div>

              <div className="tf-admin-stat-card">
                <div className="tf-admin-stat-top">
                  <span>ENQUIRIES</span>
                  <i>✉</i>
                </div>
                <strong>--</strong>
                <p>Connect a backend to track enquiries</p>
              </div>

              <div className="tf-admin-stat-card">
                <div className="tf-admin-stat-top">
                  <span>BLOG POSTS</span>
                  <i>▤</i>
                </div>
                <strong>06</strong>
                <p>Sample editorial entries</p>
              </div>

              <div className="tf-admin-stat-card">
                <div className="tf-admin-stat-top">
                  <span>WEBSITE STATUS</span>
                  <i>◉</i>
                </div>
                <strong className="tf-admin-status-text">LOCAL</strong>
                <p>Development environment</p>
              </div>
            </section>

            <section className="tf-admin-overview-grid">
              <div className="tf-admin-panel tf-admin-project-panel">
                <div className="tf-admin-panel-heading">
                  <div>
                    <span className="tf-admin-eyebrow">PORTFOLIO</span>
                    <h3>Project overview</h3>
                  </div>
                  <Link to="/projects">View Website ↗</Link>
                </div>

                <div className="tf-admin-project-list">
                  {demoProjects.map((project, index) => (
                    <div className="tf-admin-project-row" key={project.name}>
                      <div className={`tf-admin-project-icon ${project.color}`}>
                        0{index + 1}
                      </div>
                      <div className="tf-admin-project-info">
                        <strong>{project.name}</strong>
                        <span>{project.category}</span>
                      </div>
                      <span className={`tf-admin-project-status ${project.color}`}>
                        {project.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="tf-admin-panel tf-admin-activity-panel">
                <div className="tf-admin-panel-heading">
                  <div>
                    <span className="tf-admin-eyebrow">WORKSPACE</span>
                    <h3>Quick access</h3>
                  </div>
                </div>

                <div className="tf-admin-quick-links">
                  <Link to="/projects">
                    <span>◈</span>
                    <div>
                      <strong>Projects</strong>
                      <small>Explore portfolio</small>
                    </div>
                    <i>↗</i>
                  </Link>

                  <Link to="/blog">
                    <span>▤</span>
                    <div>
                      <strong>Blog</strong>
                      <small>Explore articles</small>
                    </div>
                    <i>↗</i>
                  </Link>

                  <Link to="/contact">
                    <span>✉</span>
                    <div>
                      <strong>Contact</strong>
                      <small>View contact page</small>
                    </div>
                    <i>↗</i>
                  </Link>

                  <Link to="/quote">
                    <span>✳</span>
                    <div>
                      <strong>Get a Quote</strong>
                      <small>Open enquiry form</small>
                    </div>
                    <i>↗</i>
                  </Link>
                </div>
              </div>
            </section>

            <div className="tf-admin-footer-note">
              <span>✦</span>
              This is a frontend dashboard preview. Data management
              and live updates will be connected through the backend.
            </div>
          </div>
        )}

        {activeMenu === "projects" && (
          <div className="tf-admin-content">
            <div className="tf-admin-section-intro">
              <span className="tf-admin-eyebrow">PORTFOLIO MANAGEMENT</span>
              <h2>Projects <span>workspace.</span></h2>
              <p>Review the sample project entries currently displayed on the website.</p>
            </div>

            <div className="tf-admin-panel">
              <div className="tf-admin-panel-heading">
                <h3>All projects</h3>
                <span className="tf-admin-table-count">04 ENTRIES</span>
              </div>

              <div className="tf-admin-table-wrap">
                <table className="tf-admin-table">
                  <thead>
                    <tr>
                      <th>PROJECT</th>
                      <th>CATEGORY</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {demoProjects.map((project) => (
                      <tr key={project.name}>
                        <td>{project.name}</td>
                        <td>{project.category}</td>
                        <td>
                          <span className={`tf-admin-project-status ${project.color}`}>
                            {project.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeMenu === "enquiries" && (
          <div className="tf-admin-content">
            <div className="tf-admin-section-intro">
              <span className="tf-admin-eyebrow">CLIENT COMMUNICATION</span>
              <h2>Manage <span>enquiries.</span></h2>
              <p>Incoming contact and quote requests will appear here after backend integration.</p>
            </div>

            <div className="tf-admin-empty">
              <div>✉</div>
              <h3>No connected enquiries yet</h3>
              <p>
                Your enquiry management system is not connected to a database.
                Connect the backend to receive and manage client submissions here.
              </p>
              <Link to="/contact">View Contact Page ↗</Link>
            </div>
          </div>
        )}
        {activeMenu === "clients" && (
  <div className="tf-admin-content">
    <div className="tf-admin-section-intro">
      <span className="tf-admin-eyebrow">CLIENT MANAGEMENT</span>
      <h2>Our <span>customers.</span></h2>
      <p>Manage your customers and maintain their project records.</p>
    </div>

    <div className="tf-admin-panel">
      <div className="tf-admin-panel-heading">
        <div>
          <h3>Customer directory</h3>
          <p>Manage your client relationships.</p>
        </div>

       <Link
  to="/admin/clients/add"
  className="tf-admin-primary-btn"
>
  + Add Client
</Link>
      </div>

      <div className="tf-admin-empty">
        <div>♙</div>
        <h3>No customers added yet</h3>
        <p>
          Start building your customer directory by adding
          your first client.
        </p>
      </div>
    </div>
  </div>
)}

        {activeMenu === "blog" && (
          <div className="tf-admin-content">
            <div className="tf-admin-section-intro">
              <span className="tf-admin-eyebrow">CONTENT MANAGEMENT</span>
              <h2>Blog <span>workspace.</span></h2>
              <p>Explore the editorial content currently included in the website prototype.</p>
            </div>

            <div className="tf-admin-panel">
              <div className="tf-admin-panel-heading">
                <h3>Editorial entries</h3>
                <Link to="/blog">View Blog ↗</Link>
              </div>

              <div className="tf-admin-blog-list">
                {[
                  "Building Digital Experiences That Actually Matter",
                  "Why Businesses Are Moving Towards Automation",
                  "The Role of Simplicity in Modern UI Design",
                  "Choosing the Right Technology for Your Project",
                  "Turning Business Ideas Into Digital Products",
                  "Why Every Project Needs a Clear Development Process",
                ].map((title, index) => (
                  <div className="tf-admin-blog-row" key={title}>
                    <span>0{index + 1}</span>
                    <strong>{title}</strong>
                    <Link to="/blog">Preview ↗</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeMenu === "settings" && (
          <div className="tf-admin-content">
            <div className="tf-admin-section-intro">
              <span className="tf-admin-eyebrow">PREFERENCES</span>
              <h2>Workspace <span>settings.</span></h2>
              <p>Settings and account management can be connected in a future backend phase.</p>
            </div>

            <div className="tf-admin-panel tf-admin-settings-panel">
              <div>
                <span className="tf-admin-settings-icon">◈</span>
                <div>
                  <strong>Workspace name</strong>
                  <p>TearFlow Studio</p>
                </div>
              </div>
              <div>
                <span className="tf-admin-settings-icon">◉</span>
                <div>
                  <strong>Environment</strong>
                  <p>Local development</p>
                </div>
              </div>
              <div>
                <span className="tf-admin-settings-icon">⚙</span>
                <div>
                  <strong>Backend connection</strong>
                  <p>Not connected</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;
