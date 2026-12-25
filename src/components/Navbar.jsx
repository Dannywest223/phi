import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.jpeg";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Digital Platform", "/digital-platform"],
  ["Membership", "/membership"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const items = links.map(([label, to]) => (
    <NavLink
      key={to}
      to={to}
      end
      onClick={close}
      className={({ isActive }) =>
        `py-2 font-medium hover:text-primary ${isActive ? "text-primary" : "text-gray-700"}`
      }
    >
      {label}
    </NavLink>
  ));
  const join = (
    <Link to="/membership" onClick={close} className="bg-primary text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark">
      Become a member
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <Link to="/" onClick={close} className="flex items-center gap-3">
          <img src={logo} alt="" className="w-14 h-14 object-contain" />
          <span className="leading-tight">
            <span className="block text-xl font-bold text-primary">PHI-MCSL</span>
            <span className="hidden sm:block lg:hidden xl:block text-xs text-gray-600">
              Port Harcourt Integrated Multipurpose Cooperative Society
            </span>
          </span>
        </Link>
        <div className="hidden lg:flex items-center gap-6 text-sm">{items}{join}</div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && <div className="lg:hidden flex flex-col gap-2 px-6 pb-6">{items}{join}</div>}
    </header>
  );
}