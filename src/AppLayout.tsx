// src/AppLayout.tsx
import { motion, AnimatePresence } from "motion/react";
import { Outlet, useLocation } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import ScrollToTop from "./ScrollToTop";
export default function AppLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
        <ScrollToTop />
      <Navigation />

      <main className="pt-20">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        
      </main>

      <Footer />
    </div>
  );
}
