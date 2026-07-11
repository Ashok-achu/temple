import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../../pages/Home";
import Explore from "../../pages/Explore";
import TempleDetails from "../../pages/TempleDetails";
import About from "../../pages/About";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/temple/:id" element={<TempleDetails />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;