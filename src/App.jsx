import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Artifact from "./pages/Artifact";
import ScrollProgress from "./components/ScrollProgress";

export default function App() {
  return (
    <Router>
      <ScrollProgress />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artifact" element={<Artifact />} />
      </Routes>
    </Router>
  );
}
