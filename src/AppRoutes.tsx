// src/AppRoutes.tsx
import { Routes, Route } from "react-router-dom";
import AppLayout from "./AppLayout";

import { HomePage } from "./components/HomePage";
import {AboutPage} from "./components/AboutPage";
import ServicesPage from "./components/ServicesPage";
import {PortfolioPage} from "./components/PortfolioPage";
import {ProjectDetailPage} from "./components/ProjectDetailPage";
import {ContactPage} from "./components/ContactPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/project/:id" element={<ProjectDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
    </Routes>
  );
}
