import { useEffect, useRef, useState } from "react";
import { GraduationCap, Download, FileText, ShieldCheck } from "lucide-react";
import { newsItems, resourceLinks, pageHeroes } from "../data/content";

const iconMap = { GraduationCap, Download, FileText, ShieldCheck };

// Free Unsplash photos. Swap any line for your own, e.g. "/images/agm.jpg"
const unsplash = (id, width = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${width}`;

const heroPhoto = unsplash("1758518730083-4c12527b6742", 2000); // members meeting

// One photo for each type of resource, matched by its icon name
const resourcePhotos = {
  GraduationCap: unsplash("1758519288495-5f79a4bbab83"), // discussion and learning
  Download: unsplash("1758518731462-d091b0b4ed0d"), // signing a form
  FileText: unsplash("1775163024488-e88e4a71179f"), // reviewing paperwork
  ShieldCheck: unsplash("1758611972678-bc3b29b4718f"), // colleagues checking documents
};

const wrap = "max-w-7xl mx-auto px-6";

// Gentle fade-up when scrolled into view
function Reveal({ delay = 0, className = "", children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return setShown(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-1000 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function Heading({ label, title, subtitle }) {
  return (
    <Reveal className="text-center max-w-2xl mx-auto mb-14">
      <p className="text-sm font-semibold text-primary mb-3">{label}</p>
      <h2 className="font-serif text-3xl md:text-4xl text-gray-900">{title}</h2>
      <div className="w-16 h-0.5 bg-accent mx-auto my-5" />
      <p className="text-lg text-gray-600 leading-relaxed">{subtitle}</p>
    </Reveal>
  );
}

function Photo({ src, className = "" }) {
  return (
    <div className={`overflow-hidden bg-gradient-to-br from-primary to-primary-light ${className}`}>
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
    </div>
  );
}

export default function ResourcesPage() {
  const hero = pageHeroes.resources || {
    badge: "Resources & News",
    titleLine1: "Stay informed.",
    titleAccent: "Stay empowered.",
    subtitle:
      "News, announcements, member education, downloads and official cooperative reports — all in one place.",
  };

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden text-white bg-primary-dark">
        <Photo src={heroPhoto} className="absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-dark via-primary-dark/85 to-primary-dark/40" />
        <div className={`${wrap} py-24 md:py-36`}>
          <Reveal className="max-w-2xl">
            <p className="flex items-center gap-3 text-sm font-semibold text-accent mb-6">
              <span className="w-10 h-0.5 bg-accent" />
              {hero.badge}
            </p>
            <h1 className="font-serif text-4xl md:text-6xl leading-tight mb-6">
              {hero.titleLine1}
              <span className="block italic text-accent">{hero.titleAccent}</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">{hero.subtitle}</p>
          </Reveal>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-20 md:py-28 bg-white">
        <div className={wrap}>
          <Heading
            label="News & Announcements"
            title="What's happening at PHI-MCSL"
            subtitle="Important updates, notices and announcements for members and prospective members."
          />
          <div className="grid md:grid-cols-3 gap-x-10 gap-y-12">
            {newsItems.map((n, i) => (
              <Reveal key={i} delay={(i % 3) * 150}>
                <article className="group h-full border-t-2 border-gray-900 hover:border-accent transition-colors duration-300 pt-6">
                  <p className="flex flex-wrap justify-between gap-2 text-sm mb-4">
                    <span className="font-semibold text-primary">{n.category}</span>
                    <span className="text-gray-500">{n.date}</span>
                  </p>
                  <h3 className="font-serif text-2xl leading-snug text-gray-900 mb-3 group-hover:text-primary transition-colors">
                    {n.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{n.excerpt}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className={wrap}>
          <Heading
            label="Member Resources"
            title="Everything you need, in one place"
            subtitle="Educational materials, official forms, reports and cooperative policies."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {resourceLinks.map((r, i) => {
              const Icon = iconMap[r.icon] || FileText;
              return (
                <Reveal key={r.title} delay={(i % 4) * 130}>
                  <div className="group h-full bg-white border border-gray-200 rounded-lg overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                    <Photo src={resourcePhotos[r.icon] || resourcePhotos.FileText} className="aspect-[4/3]" />
                    <div className="relative px-6 pb-8 pt-10 text-center">
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white text-primary border-2 border-accent flex items-center justify-center">
                        <Icon size={24} />
                      </div>
                      <h3 className="font-serif text-xl text-gray-900 mb-3">{r.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{r.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* NOTE */}
      <section className="py-20 bg-primary-dark text-white">
        <Reveal className="max-w-3xl mx-auto px-6 text-center">
          <Download className="mx-auto mb-5 text-accent" size={32} />
          <p className="font-serif text-xl md:text-2xl leading-relaxed">
            Documents, forms and reports will be made available for download as
            the cooperative's digital platform rolls out.
          </p>
        </Reveal>
      </section>
    </>
  );
}