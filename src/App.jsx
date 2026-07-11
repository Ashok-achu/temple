// src/App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home          from "./pages/Home";
import TempleListing from "./pages/TempleListing";
import TempleDetails from "./pages/TempleDetails";
import Navbar        from "../components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="w-full min-h-screen overflow-x-hidden">
        <Routes>
          {/* Home */}
          <Route path="/"                      element={<Home />} />

          {/* Temple listing — filters via query params */}
          <Route path="/temples"               element={<TempleListing />} />

          {/* Temple detail — slug-based for SEO */}
          <Route path="/temple/:slug"          element={<TempleDetails />} />

          {/* 404 fallback */}
          <Route path="*"                      element={<Home />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;