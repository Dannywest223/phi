import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, UserCircle2 } from "lucide-react";
import logo from "../assets/logo.jpeg";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Schemes", "/schemes"],
  ["Membership", "/membership"],
  ["Resources", "/resources"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const close = () => setOpen(false);

  // Close the menu when the page changes
  useEffect(() => setOpen(false), [pathname]);

  // Close the menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3 xl:gap-4">
        {/* Logo */}
        <Link to="/" onClick={close} className="flex items-center gap-2 sm:gap-3 min-w-0">
          <img src={logo} alt="PHI-MCSL Logo" className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 object-contain" />
          <span className="min-w-0 leading-tight">
            <span className="block text-lg sm:text-xl font-bold text-primary whitespace-nowrap">PHI-MCSL</span>
            <span className="hidden sm:block max-w-[13rem] text-xs text-gray-600">
              Port Harcourt Integrated Multipurpose Cooperative Society
            </span>
          </span>
        </Link>

        {/* Desktop links: large screens only */}
        <div className="hidden xl:flex items-center gap-5 text-sm">
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `relative py-2 font-medium whitespace-nowrap transition hover:text-primary after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:bg-primary after:origin-left after:transition-transform after:duration-300 ${
                  isActive ? "text-primary after:scale-x-100" : "text-gray-700 after:scale-x-0 hover:after:scale-x-100"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/portal/login"
            onClick={close}
            className="hidden xl:inline-flex items-center gap-2 whitespace-nowrap border-2 border-primary text-primary px-4 py-2 rounded-lg font-semibold text-sm hover:bg-primary hover:text-white transition"
          >
            <UserCircle2 size={18} />
            Member Portal
          </Link>
          {/* Also shown on tablets */}
          <Link
            to="/membership"
            onClick={close}
            className="hidden md:inline-block whitespace-nowrap bg-primary text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-dark transition"
          >
            Become a Member
          </Link>
          {/* Menu button */}
          <button
            type="button"
            className="xl:hidden p-2 rounded-lg text-primary hover:bg-gray-100"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Phone and tablet menu */}
      {open && (
        <div id="mobile-menu" className="xl:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto bg-white border-t">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <div className="grid sm:grid-cols-2 gap-1">
              {links.map(([label, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  onClick={close}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg font-medium transition ${
                      isActive ? "bg-primary/10 text-primary" : "text-gray-700 hover:bg-gray-100"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-3 mt-4 md:grid-cols-1">
              <Link
                to="/portal/login"
                onClick={close}
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary px-5 py-3 rounded-lg font-semibold"
              >
                <UserCircle2 size={18} />
                Member Portal
              </Link>
              <Link
                to="/membership"
                onClick={close}
                className="md:hidden bg-primary text-white text-center px-5 py-3 rounded-lg font-semibold hover:bg-primary-dark"
              >
                Become a Member
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}