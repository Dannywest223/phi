import { useEffect, useRef, useState } from "react";
import {
  CalendarDays, CalendarRange, CalendarCheck, Package, Repeat, Layers, ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { schemes, pageHeroes } from "../data/content";

const iconMap = { CalendarDays, CalendarRange, CalendarCheck, Package, Repeat, Layers };

// Free Unsplash photos. Swap any line for your own, e.g. "/images/market.jpg"
const unsplash = (id, width = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${width}`;

const heroPhoto = unsplash("1721831143856-81ad5de04de4", 2000); // jar of coins
const stepsPhoto = unsplash("1758518731462-d091b0b4ed0d", 1200); // signing a form
const ctaPhoto = unsplash("1758518730083-4c12527b6742", 2000); // members meeting

// One photo for each type of scheme, matched by its icon name
const schemePhotos = {
  CalendarDays: unsplash("1734255026082-82fdc81991f0"), // market traders in Ibadan
  CalendarRange: unsplash("1758024806890-1046639104dc"), // coins going into a wallet
  CalendarCheck: unsplash("1494539408603-b4f5aec1946a"), // full jar of coins
  Package: unsplash("1512360117454-22f9188c2379"), // sacks of grain
  Repeat: unsplash("1721059050924-eaf014837bd1"), // hands joined together
  Layers: unsplash("1758519288495-5f79a4bbab83"), // planning discussion
};

const steps = [
  {
    title: "Be a Registered Member",
    desc: "Complete your PHI-MCSL membership registration and meet the basic requirements.",
  },
  {
    title: "Choose Your Scheme",
    desc: "Select a savings or thrift scheme that suits your income and financial goals.",
  },
  {
    title: "Start Contributing",
    desc: "Begin your regular contributions and track your progress with clear records.",
  },
];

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
      {subtitle && <p className="text-lg text-gray-600 leading-relaxed">{subtitle}</p>}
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

export default function SchemesPage() {
  const hero = pageHeroes.schemes || {
    badge: "Our Schemes",
    titleLine1: "Cooperative savings schemes",
    titleAccent: "built for every member.",
    subtitle:
      "From daily thrift to rotational contributions — our schemes help members save consistently and grow together.",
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

      {/* SCHEMES GRID */}
      <section className="py-20 md:py-28 bg-white">
        <div className={wrap}>
          <Heading
            label="Savings & Thrift Schemes"
            title="Choose the scheme that fits your rhythm"
            subtitle="All schemes are approved by the cooperative and managed with transparent records for every member."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {schemes.map((s, i) => {
              const Icon = iconMap[s.icon] || Layers;
              return (
                <Reveal key={s.id} delay={(i % 3) * 150}>
                  <article className="group h-full bg-white border border-gray-200 rounded-lg overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-xl">
                    <Photo src={schemePhotos[s.icon] || schemePhotos.Layers} className="aspect-[3/2]" />
                    <div className="relative px-7 pb-8 pt-10">
                      <div className="absolute -top-7 left-7 w-14 h-14 rounded-full bg-white text-primary border-2 border-accent flex items-center justify-center transition duration-300 group-hover:bg-primary group-hover:text-white">
                        <Icon size={24} />
                      </div>
                      <span className="absolute top-4 right-6 font-serif text-3xl text-primary/20">
                        {s.id}
                      </span>
                      <h3 className="font-serif text-xl text-gray-900 mb-3">{s.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{s.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW TO PARTICIPATE */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className={wrap}>
          <Heading label="How to Participate" title="Three steps to join any scheme" />
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <Photo src={stepsPhoto} className="aspect-[4/3] rounded-lg shadow-xl" />
            </Reveal>
            <ol className="space-y-10">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 200} className="flex gap-5">
                    <span className="shrink-0 w-12 h-12 rounded-full bg-primary text-white font-serif text-xl flex items-center justify-center ring-4 ring-accent/30">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-gray-900 mb-2">{s.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{s.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden py-24 text-white text-center bg-primary-dark">
        <Photo src={ctaPhoto} className="absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-primary-dark/85" />
        <Reveal className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Ready to start a scheme?</h2>
          <p className="text-white/90 mb-8 text-lg">
            Join PHI-MCSL and begin building your savings discipline today.
          </p>
          <Link
            to="/membership"
            className="group inline-flex items-center gap-2 bg-accent text-primary-dark px-8 py-4 rounded-lg font-semibold transition hover:bg-white"
          >
            Explore Membership
            <ArrowRight size={18} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}