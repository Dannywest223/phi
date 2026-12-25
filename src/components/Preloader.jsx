import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PAGE_INFO = {
  "/": { label: "Home", title: "Financial Security, Built Together" },
  "/about": { label: "About Us", title: "About PHI-MCSL" },
  "/services": { label: "Our Services", title: "Cooperative Solutions" },
  "/digital-platform": { label: "Digital Platform", title: "Digital Cooperative Platform" },
  "/membership": { label: "Membership", title: "Join PHI-MCSL" },
  "/contact": { label: "Contact Us", title: "Get in Touch" },
};

export default function Preloader() {
  const { pathname } = useLocation();
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setFading(false);
    setHidden(false);

    // ~2 seconds total: 1.5s visible, then 0.5s fade out
    const fadeTimer = setTimeout(() => setFading(true), 1500);
    const hideTimer = setTimeout(() => setHidden(true), 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname]);

  if (hidden) return null;

  const info = PAGE_INFO[pathname] || PAGE_INFO["/"];

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center px-6 transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "linear-gradient(135deg, rgba(11,94,59,0.35) 0%, rgba(8,67,42,0.45) 100%)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
    >
      {/* Glass card */}
      <div
        className="flex flex-col items-center text-center px-10 py-12 rounded-3xl border border-white/40 shadow-2xl max-w-md w-full"
        style={{
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
        }}
      >
        {/* Logo */}
        <img
          src="/favicon.png"
          alt="PHI-MCSL"
          className="h-20 w-20 object-contain mb-5"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.parentElement.insertAdjacentHTML(
              "afterbegin",
              '<div class="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl mb-5">PH</div>'
            );
          }}
        />

        {/* Thin accent divider */}
        <div className="w-10 h-0.5 bg-accent mb-4" />

        {/* Label */}
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2">
          {info.label}
        </span>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900">
          {info.title}
        </h1>

        {/* Subtle brand line */}
        <p className="text-xs text-gray-500 mt-4 tracking-wide">
          Port Harcourt Integrated Multipurpose Cooperative Society Ltd
        </p>

        {/* Subtle animated bar */}
        <div className="w-32 h-[2px] bg-gray-200 rounded-full mt-8 overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-primary via-accent to-primary animate-glass-bar" />
        </div>
      </div>

      <style>{`
        @keyframes glass-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-glass-bar {
          animation: glass-bar 1.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}