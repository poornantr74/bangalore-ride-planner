import "@/App.css";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Link } from "react-router-dom";
import Home from "./pages/Home";
import RouteList from "./pages/RouteList";
import RouteDetail from "./pages/RouteDetail";
import About from "./pages/About";
import States from "./pages/States";
import StateDetail from "./pages/StateDetail";
import DistrictDetail from "./pages/DistrictDetail";

// Scroll to the top on every route change, so a route page always opens
// from the top instead of keeping the scroll position of the previous page.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Sticky top header: brand on the left, smart buttons on the right.
function SiteHeader() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const goToBestRide = () => {
    const scroll = () => {
      document.getElementById('best-ride')?.scrollIntoView({ behavior: 'smooth' });
    };
    if (pathname === '/') {
      scroll();
    } else {
      navigate('/');
      // Home mounts after navigation; scroll once it is there.
      setTimeout(scroll, 350);
    }
  };
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="site-header-brand">
          <img src="/logo-mark.png" alt="All India Ride Planner logo" className="site-header-logo-img" />
          <span className="site-header-name">
            All India<span className="site-header-name-accent">Ride</span>Planner
          </span>
        </Link>
        <nav className="site-header-nav">
          <Link to="/" className="site-header-link">Home</Link>
          <Link to="/routes" className="site-header-link">Routes</Link>
          <Link to="/states" className="site-header-link">States</Link>
          <Link to="/about" className="site-header-link">About</Link>
          <button type="button" className="site-header-cta" onClick={goToBestRide}>
            Best Ride ↓
          </button>
        </nav>
      </div>
    </header>
  );
}
function SiteFooter() {
  return (
    <footer className="site-footer">
      <p><Link to="/about" className="site-footer-link">About</Link></p> <p>Contact us</p>
      <p>
        <a href="mailto:venkatpoorna081@gmail.com">venkatpoorna081@gmail.com</a>
      </p>
      <p>
        © {new Date().getFullYear()} All India Ride Planner. Ride safe.
      </p>
    </footer>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="App">
        <SiteHeader />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/routes" element={<RouteList />} />
          <Route path="/routes/:id" element={<RouteDetail />} />
          <Route path="/states" element={<States />} />
          <Route path="/states/:stateId/:districtId" element={<DistrictDetail />} />
          <Route path="/states/:stateId" element={<StateDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <SiteFooter />
      </div>
    </BrowserRouter>
  );
}
