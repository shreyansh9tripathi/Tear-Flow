
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Industries from "./pages/Industries";
import Process from "./pages/Process";
import Contact from "./pages/Contact";
import GetQuote from "./pages/GetQuote";
import FAQ from "./pages/FAQ";
import Blog from "./pages/Blog";
import BlogDetails from "./pages/BlogDetails";
import ProjectDetails from "./pages/ProjectDetails";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminLogin from "./pages/admin/adminLogin";
import AddClient from "./pages/admin/AddClient";


function NotFound() {
  return (
    <main>
      <h1>404 - Page Not Found</h1>
      <p className="mu">The page you are looking for does not exist.</p>
    </main>
  );
}

function AppRoutes() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.hash
      ? location.hash.slice(1)
      : location.pathname === "/contact"
        ? "contact-form"
        : "";

    const frame = window.requestAnimationFrame(() => {
      const target = targetId ? document.getElementById(targetId) : null;
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth";

      if (target) {
        target.scrollIntoView({
          behavior,
          block: "start",
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior,
        });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <div
      key={`${location.pathname}${location.search}${location.hash}`}
      className="tf-route-transition"
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/process" element={<Process />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<GetQuote />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/clients/add" element={<AddClient />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <AppRoutes />
      <Footer />
    </BrowserRouter>
  );
}

export default App;
