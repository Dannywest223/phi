import { Link } from "react-router-dom";
import { org } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              PH
            </div>
            <div>
              <div className="text-white font-bold">PHI-MCSL</div>
              <div className="text-xs text-gray-400">Cooperative Society</div>
            </div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            {org.name}. {org.tagline}
          </p>
        </div>

        <div>
          <div className="text-white font-semibold mb-4">Quick Links</div>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
            <li><Link to="/digital-platform" className="hover:text-white transition">Digital Platform</Link></li>
            <li><Link to="/membership" className="hover:text-white transition">Membership</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-white font-semibold mb-4">Our Services</div>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/services" className="hover:text-white transition">Savings & Contributions</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Loans & Credit</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Housing Projects</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Investments</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Welfare Services</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Commodity Sales</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-white font-semibold mb-4">Contact</div>
          <ul className="space-y-2.5 text-sm text-gray-400">
            <li>{org.location}</li>
            <li>{org.email}</li>
            <li>{org.phone}</li>
          </ul>
          <div className="mt-5">
            <Link
              to="/membership"
              className="inline-block bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-dark transition"
            >
              Become a Member
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-12 pt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-gray-500">
          <div>© {new Date().getFullYear()} {org.shortName}. All rights reserved.</div>
          <div className="flex gap-5">
            <Link to="/about" className="hover:text-gray-300">About</Link>
            <Link to="/services" className="hover:text-gray-300">Services</Link>
            <Link to="/contact" className="hover:text-gray-300">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}