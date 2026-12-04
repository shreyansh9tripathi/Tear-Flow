
import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { apiUrl } from "../../lib/api";

const menuItems = [
  { label: "Overview", icon: "◆", id: "overview" },
  { label: "Projects", icon: "◈", id: "projects" },
  { label: "Enquiries", icon: "✉", id: "enquiries" },
  { label: "Blog Posts", icon: "▤", id: "blog" },
  { label: "Settings", icon: "⚙", id: "settings" },
  { label: "Add Client", icon: "+", id: "clients" },
];

const demoProjects = [
  { name: "Smart Coaching Management", category: "Software", status: "Concept", color: "purple" },
  { name: "Restaurant QR Ordering", category: "Web Development", status: "Concept", color: "blue" },
  { name: "Certificate Verification", category: "Software", status: "Prototype", color: "pink" },
  { name: "E-commerce Platform", category: "Web Development", status: "Concept", color: "orange" },
];

function formatSubmissionDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const token = sessionStorage.getItem("adminToken");
  const [authChecking, setAuthChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [adminUser, setAdminUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [enquiriesLoading, setEnquiriesLoading] = useState(false);
  const [enquiriesError, setEnquiriesError] = useState("");
  const [enquiryPage, setEnquiryPage] = useState(1);
  const [enquiryReload, setEnquiryReload] = useState(0);
  const [enquiryPagination, setEnquiryPagination] = useState({
    page: 1,
    total: 0,
    totalPages: 0,
  });

  useEffect(() => {
    if (!token) {
      return undefined;
    }

    let cancelled = false;

    async function checkSession() {
      try {
        const response = await fetch(apiUrl("/api/admin/session"), {
          headers: { Authorization: `Bearer ${token}` },
          cache: "no-store",
        });
        const data = await response.json().catch(() => ({}));

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("adminToken");
          sessionStorage.removeItem("adminUser");
          navigate("/admin/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Could not verify admin session");
        }

        if (!cancelled) {
          setAdminUser(data.admin);
          setAuthenticated(true);
        }
      } catch (error) {
        if (!cancelled) setAuthError(error.message);
      } finally {
        if (!cancelled) setAuthChecking(false);
      }
    }

    checkSession();
    return () => {
      cancelled = true;
    };
  }, [navigate, token]);

  useEffect(() => {
    if (!authenticated || activeMenu !== "enquiries") return undefined;

    let cancelled = false;

    async function loadEnquiries() {
      try {
        const query = new URLSearchParams({
          page: String(enquiryPage),
          limit: "25",
        });
        const response = await fetch(
          apiUrl(`/api/admin/inquiries?${query.toString()}`),
          {
            headers: { Authorization: `Bearer ${token}` },
            cache: "no-store",
          }
        );
        const data = await response.json().catch(() => ({}));

        if (response.status === 401 || response.status === 403) {
          sessionStorage.removeItem("adminToken");
          sessionStorage.removeItem("adminUser");
          navigate("/admin/login", { replace: true });
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Could not load enquiries");
        }

        if (!cancelled) {
          setEnquiries(data.inquiries);
          setEnquiryPagination(data.pagination);
        }
      } catch (error) {
        if (!cancelled) setEnquiriesError(error.message);
      } finally {
        if (!cancelled) setEnquiriesLoading(false);
      }
    }

    loadEnquiries();
    return () => {
      cancelled = true;
    };
  }, [activeMenu, authenticated, enquiryPage, enquiryReload, navigate, token]);

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  if (authChecking) {
    return <main className="tf-admin-auth-state">Checking admin session…</main>;
  }

  if (!authenticated) {
    return (
      <main className="tf-admin-auth-state" role="alert">
        {authError || "Admin session is not valid. Please sign in again."}
        <button type="button" onClick={() => window.location.reload()}>
          Retry
        </button>
      </main>
    );
  }

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminUser");
    navigate("/admin/login", { replace: true });
  };

  const startEnquiryFetch = () => {
    setEnquiriesLoading(true);
    setEnquiriesError("");
  };

  const activeItem = menuItems.find((item) => item.id === activeMenu);

  return (
    <main className="tf-admin">
      <aside className={`tf-admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <Link to="/" className="tf-admin-brand">
          <span className="tf-admin-brand-icon">◆</span>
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
                if (item.id === "enquiries" && activeMenu !== item.id) {
                  startEnquiryFetch();
                }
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
            <span>✦</span>
            <strong>Need assistance?</strong>
            <p>Manage your workspace and website content.</p>
            <Link to="/contact">Contact Support →</Link>
          </div>

          <Link to="/" className="tf-admin-back-site">
            ← Back to Website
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
              <i></i> SECURE SESSION
            </span>

            <div className="tf-admin-avatar">
              {adminUser?.username?.slice(0, 2).toUpperCase() || "TF"}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              style={{
                padding: "10px 16px",
                borderRadius: "8px",
                border: "1px solid #ffffff30",
                background: "#1b1821",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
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
                  Explore Website →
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
                <div className="tf-admin-stat-top"><span>PROJECTS</span><i>◈</i></div>
                <strong>04</strong>
                <p>Sample portfolio entries</p>
              </div>

              <div className="tf-admin-stat-card">
                <div className="tf-admin-stat-top"><span>ENQUIRIES</span><i>✉</i></div>
                <strong className="tf-admin-status-text">LIVE</strong>
                <p>Review contact messages and quotes in Enquiries</p>
              </div>

              <div className="tf-admin-stat-card">
                <div className="tf-admin-stat-top"><span>BLOG POSTS</span><i>▤</i></div>
                <strong>06</strong>
                <p>Sample editorial entries</p>
              </div>

              <div className="tf-admin-stat-card">
                <div className="tf-admin-stat-top"><span>WEBSITE STATUS</span><i>◉</i></div>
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
                  <Link to="/projects">View Website →</Link>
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
                  <Link to="/projects"><span>◈</span><div><strong>Projects</strong><small>Explore portfolio</small></div><i>→</i></Link>
                  <Link to="/blog"><span>▤</span><div><strong>Blog</strong><small>Explore articles</small></div><i>→</i></Link>
                  <Link to="/contact"><span>✉</span><div><strong>Contact</strong><small>View contact page</small></div><i>→</i></Link>
                  <Link to="/quote"><span>✦</span><div><strong>Get a Quote</strong><small>Open enquiry form</small></div><i>→</i></Link>
                </div>
              </div>
            </section>

            <div className="tf-admin-footer-note">
              <span>✦</span>
              Quote requests are loaded from the protected backend database.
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
                  <thead><tr><th>PROJECT</th><th>CATEGORY</th><th>STATUS</th></tr></thead>
                  <tbody>
                    {demoProjects.map((project) => (
                      <tr key={project.name}>
                        <td>{project.name}</td>
                        <td>{project.category}</td>
                        <td><span className={`tf-admin-project-status ${project.color}`}>{project.status}</span></td>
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
              <p>Review contact messages and project quote requests.</p>
            </div>

            <div className="tf-admin-panel">
              <div className="tf-admin-panel-heading">
                <div>
                  <h3>All enquiries</h3>
                  <p>{enquiryPagination.total} total submissions</p>
                </div>
                <button
                  type="button"
                  className="tf-admin-refresh-btn"
                  onClick={() => {
                    startEnquiryFetch();
                    setEnquiryReload((count) => count + 1);
                  }}
                  disabled={enquiriesLoading}
                >
                  {enquiriesLoading ? "Refreshing…" : "Refresh"}
                </button>
              </div>

              {enquiriesError && (
                <p className="tf-admin-request-error" role="alert">
                  {enquiriesError}
                </p>
              )}

              {!enquiriesError && !enquiriesLoading && enquiries.length === 0 && (
                <div className="tf-admin-empty">
                  <div>✉</div>
                  <h3>No enquiries yet</h3>
                  <p>New contact messages and quote requests will appear here.</p>
                </div>
              )}

              {enquiriesLoading && (
                <p className="tf-admin-request-state" role="status">
                  Loading enquiries…
                </p>
              )}

              {enquiries.length > 0 && (
                <>
                  <div className="tf-admin-table-wrap">
                    <table className="tf-admin-table tf-admin-enquiry-table">
                      <thead>
                        <tr>
                          <th>RECEIVED</th>
                          <th>CONTACT</th>
                          <th>REQUEST</th>
                          <th>BUDGET / TIMELINE</th>
                          <th>DETAILS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enquiries.map((enquiry) => (
                          <tr key={`${enquiry.type}-${enquiry.id}`}>
                            <td>
                              <span className="tf-admin-enquiry-date">
                                {formatSubmissionDate(enquiry.created_at)}
                              </span>
                              <span className="tf-admin-enquiry-id">
                                #{enquiry.id}
                              </span>
                            </td>
                            <td>
                              <span className={`tf-admin-inquiry-type ${enquiry.type}`}>
                                {enquiry.type === "quote" ? "QUOTE" : "MESSAGE"}
                              </span>
                              <strong>{enquiry.name}</strong>
                              <a href={`mailto:${enquiry.email}`}>
                                {enquiry.email}
                              </a>
                              {enquiry.company && <span>{enquiry.company}</span>}
                            </td>
                            <td>
                              {enquiry.project_type || enquiry.subject || "General enquiry"}
                            </td>
                            <td>
                              <span>{enquiry.budget || "Not specified"}</span>
                              <span>{enquiry.timeline || "Not specified"}</span>
                            </td>
                            <td>
                              <span
                                className="tf-admin-enquiry-details"
                                title={enquiry.details}
                              >
                                {enquiry.details}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {enquiryPagination.totalPages > 1 && (
                    <div className="tf-admin-pagination">
                      <span>
                        Page {enquiryPagination.page} of {enquiryPagination.totalPages}
                      </span>
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            startEnquiryFetch();
                            setEnquiryPage((page) => page - 1);
                          }}
                          disabled={enquiryPagination.page <= 1 || enquiriesLoading}
                        >
                          Previous
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            startEnquiryFetch();
                            setEnquiryPage((page) => page + 1);
                          }}
                          disabled={
                            enquiryPagination.page >= enquiryPagination.totalPages ||
                            enquiriesLoading
                          }
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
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
                <Link to="/admin/clients/add" className="tf-admin-primary-btn">+ Add Client</Link>
              </div>
              <div className="tf-admin-empty">
                <div>◎</div>
                <h3>No customers added yet</h3>
                <p>Start building your customer directory by adding your first client.</p>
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
                <Link to="/blog">View Blog →</Link>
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
                    <Link to="/blog">Preview →</Link>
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
              <div><span className="tf-admin-settings-icon">◈</span><div><strong>Workspace name</strong><p>TearFlow Studio</p></div></div>
              <div><span className="tf-admin-settings-icon">◉</span><div><strong>Environment</strong><p>Local development</p></div></div>
              <div><span className="tf-admin-settings-icon">⚙</span><div><strong>Backend connection</strong><p>JWT-protected API</p></div></div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminDashboard;
