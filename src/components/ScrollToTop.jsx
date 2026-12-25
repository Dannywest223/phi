import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

    const titles = {
      "/": "Home | PHI-MCSL",
      "/about": "About Us | PHI-MCSL",
      "/services": "Our Services | PHI-MCSL",
      "/digital-platform": "Digital Platform | PHI-MCSL",
      "/membership": "Membership | PHI-MCSL",
      "/contact": "Contact Us | PHI-MCSL",
    };
    document.title = titles[pathname] || "PHI-MCSL";
  }, [pathname]);

  return null;
}