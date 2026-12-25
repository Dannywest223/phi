import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Preloader from "./components/Preloader";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import SchemesPage from "./pages/SchemesPage";
import MembershipPage from "./pages/MembershipPage";
import ResourcesPage from "./pages/ResourcesPage";
import DigitalPlatformPage from "./pages/DigitalPlatformPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  return (
    <BrowserRouter>
      <Preloader />
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/schemes" element={<SchemesPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/digital-platform" element={<DigitalPlatformPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}