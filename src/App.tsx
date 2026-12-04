
import { useEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Bioenergy from "./pages/Bioenergy";
import Biofertilizers from "./pages/Biofertilizers";
import Projects from "./pages/Projects";
import Research from "./pages/Research";
import Contact from "./pages/Contact";
import LeadershipProfile from "./pages/LeadershipProfile";
import ServiceDetail from "./pages/ServiceDetail";
import NotFound from "./pages/NotFound";

import {
  getService,
} from "./data/serviceDetails";

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/about": "About Us",
  "/bioenergy": "Bioenergy",
  "/biofertilizers": "Biofertilizers",
  "/projects": "Projects",
  "/research": "R&D & Innovation",
  "/contact": "Contact",
};

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;

    let pageTitle =
      pageTitles[pathname] ?? "Page Not Found";

    // Leadership profile title
    if (pathname.startsWith("/about/leadership/")) {
      pageTitle = "Executive Profile";
    }

    // Bioenergy service title
    if (pathname.startsWith("/bioenergy/")) {
      const slug = pathname.split("/")[2];

      const service = getService(
        "bioenergy",
        slug
      );

      pageTitle = service
        ? `${service.title} | Bioenergy`
        : "Page Not Found";
    }

    // Biofertilizer service title
    if (pathname.startsWith("/biofertilizers/")) {
      const slug = pathname.split("/")[2];

      const service = getService(
        "biofertilizers",
        slug
      );

      pageTitle = service
        ? `${service.title} | Biofertilizers`
        : "Page Not Found";
    }

    document.title =
      `${pageTitle} | Sphoorthi Bioenergy Private Limited`;

    // Scroll to section for hash links
    if (location.hash) {
      const targetId = decodeURIComponent(
        location.hash.slice(1)
      );

      const frame = requestAnimationFrame(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({
            behavior: "smooth",
          });
      });

      return () => cancelAnimationFrame(frame);
    }

    // Start every new page at the top
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  }, [
    location.pathname,
    location.hash,
  ]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <RouteEffects />

      <Header />

      <main id="main-content">
        <Routes>
          {/* HOME */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* ABOUT US */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* LEADERSHIP DETAILS */}
          <Route
            path="/about/leadership/:slug"
            element={<LeadershipProfile />}
          />

          {/* BIOENERGY MAIN PAGE */}
          <Route
            path="/bioenergy"
            element={<Bioenergy />}
          />

          {/* BIOENERGY SERVICE DETAILS */}
          <Route
            path="/bioenergy/:slug"
            element={
              <ServiceDetail category="bioenergy" />
            }
          />

          {/* BIOFERTILIZERS MAIN PAGE */}
          <Route
            path="/biofertilizers"
            element={<Biofertilizers />}
          />

          {/* BIOFERTILIZER SERVICE DETAILS */}
          <Route
            path="/biofertilizers/:slug"
            element={
              <ServiceDetail category="biofertilizers" />
            }
          />

          {/* OTHER PAGES */}
          <Route
            path="/projects"
            element={<Projects />}
          />

          <Route
            path="/research"
            element={<Research />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* INVALID ROUTES */}
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
