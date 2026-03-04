// src/ScrollToTop.tsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Instant scroll
   // window.scrollTo(0, 0);

    // Or smooth scroll:
     window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}
