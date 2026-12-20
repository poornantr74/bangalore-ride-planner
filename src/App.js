import "@/App.css";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import RouteList from "./pages/RouteList";
import RouteDetail from "./pages/RouteDetail";

// Scroll to the top on every route change, so a route page always opens
// from the top instead of keeping the scroll position of the previous page.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/routes" element={<RouteList />} />
          <Route path="/routes/:id" element={<RouteDetail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
