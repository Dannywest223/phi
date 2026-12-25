import { Link } from "react-router-dom";
import {
  CheckCircle2, PiggyBank, HandCoins, Home as HomeIcon,
  TrendingUp, HeartHandshake, ShoppingCart, Quote,
} from "lucide-react";
import {
  services, trustPillars, quickStats,
  leadership, testimonials, roadmapPhases,
} from "../data/content";

const iconMap = { PiggyBank, HandCoins, Home: HomeIcon, TrendingUp, HeartHandshake, ShoppingCart };

// Free Unsplash photos. Swap any line for your own, e.g. "/images/hero.jpg"
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=1600`;
const photos = {
  "hero.jpg": unsplash("1762811054947-605b20298615"),
  "about.jpg": unsplash("1633158829875-e5316a358c6f"),
  "about-2.jpg": unsplash("1771366260867-7e07094579d7"),
  "savings.jpg": unsplash("1768839721719-c5ed97c1fd58"),
  "loans.jpg": unsplash("1579621970795-87facc2f976d"),
  "housing.jpg": unsplash("1760648984277-2c7ea436a10b"),
  "investment.jpg": unsplash("1579621970563-ebec7560ff3e"),
  "welfare.jpg": unsplash("1777428762770-1a5e225b1681"),
  "shopping.jpg": unsplash("1579621970588-a35d0e7ab9b6"),
  "cta.jpg": unsplash("1782594700873-bbeefef37e11"),
};

const serviceImages = {
  PiggyBank: "savings.jpg",
  HandCoins: "loans.jpg",
  Home: "housing.jpg",
  TrendingUp: "investment.jpg",
  HeartHandshake: "welfare.jpg",
  ShoppingCart: "shopping.jpg",
};

// Shows brand colour if a photo is not there yet
function Photo({ file, alt = "", className = "" }) {
  return (
    <div className={`overflow-hidden bg-gradient-to-br from-primary to-primary-light ${className}`}>
      <img
        src={photos[file]}
        alt={alt}
        className="w-full h-full object-cover"
        onError={(e) => (e.currentTarget.style.display = "none")}
      />
    </div>
  );
}

const button = "px-8 py-4 rounded-lg font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
const solid = `${button} bg-accent text-primary-dark hover:bg-white`;
const ghost = `${button} border-2 border-white/70 text-white hover:bg-white/10`;
const wrap = "max-w-7xl mx-auto px-6";
const initials = (name, fallback) => (name.startsWith("[") ? fallback : name.charAt(0));

function Heading({ title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      <div className="w-12 h-1 bg-accent mx-auto mb-5" />
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-gray-600">{subtitle}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[88vh] flex items-center justify-center text-center text-white">
        <Photo file="hero.jpg" className="absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />
        <div className="max-w-4xl px-6 pt-20 pb-36">
          <p className="font-medium text-white/90 mb-5">
            Port Harcourt Integrated Multipurpose Cooperative Society Ltd
          </p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
            Save together. Grow together.
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10">
            A member-owned cooperative where your savings build your future and
            help is close when you need it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/membership" className={solid}>Become a member</Link>
            <Link to="/services" className={ghost}>Explore services</Link>
          </div>
        </div>
      </section>

      {/* STATS: card overlapping the hero */}
      <section className="relative z-10 -mt-16">
        <div className="max-w-5xl mx-auto px-6">
          <dl className="bg-white rounded-2xl shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-y-8 p-8 border-t-4 border-accent">
            {quickStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse text-center px-3">
                <dt className="text-sm text-gray-500 mt-1">{s.label}</dt>
                <dd className="text-3xl md:text-4xl font-bold text-primary">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 md:py-28 bg-white">
        <div className={`${wrap} grid lg:grid-cols-2 gap-16 items-center`}>
          <div className="relative pb-16 pr-12">
            <Photo file="about.jpg" alt="A jar of coins with a young plant" className="aspect-[4/5] rounded-2xl" />
            <Photo file="about-2.jpg" alt="A modern home" className="absolute bottom-0 right-0 w-1/2 aspect-square rounded-2xl border-8 border-white shadow-xl" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
              Owned by members, run for members.
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              PHI-MCSL helps members build a saving habit, access fair loans and
              plan for the long term. We are registered, regulated and fully
              member-owned.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {trustPillars.map((t) => (
                <div key={t.title} className="flex gap-3">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-gray-900">{t.title}</h3>
                    <p className="text-sm text-gray-600">{t.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className={wrap}>
          <Heading title="What you can do as a member"
            subtitle="Save, borrow, invest and get support through one cooperative."
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <article key={s.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition">
                  <Photo file={serviceImages[s.icon]} className="h-56" />
                  <div className="relative p-8 pt-12">
                    <div className="absolute -top-8 left-8 w-16 h-16 rounded-2xl bg-primary text-white border-4 border-white flex items-center justify-center">
                      <Icon size={26} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{s.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="text-primary font-semibold hover:underline">
              View all services
            </Link>
          </div>
        </div>
      </section>

      {/* ROADMAP: dark timeline */}
      <section className="py-20 md:py-28 bg-primary-dark text-white">
        <div className={wrap}>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Our digital roadmap</h2>
            <p className="text-white/80 text-lg">
              We start with this website and grow into a full digital cooperative platform.
            </p>
          </div>
          <ol className="grid md:grid-cols-3 gap-10">
            {roadmapPhases.map((p) => (
              <li key={p.phase} className="border-t-4 border-accent pt-6">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-semibold text-accent">{p.phase}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${p.status === "In Progress" ? "bg-accent text-primary-dark" : "bg-white/10"}`}>
                    {p.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-white/75 leading-relaxed">{p.description}</p>
              </li>
            ))}
          </ol>
          <div className="text-center mt-12">
            <Link to="/digital-platform" className="text-accent font-semibold hover:underline">
              Learn about the digital platform
            </Link>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="py-20 md:py-28 bg-white">
        <div className={wrap}>
          <Heading title="The people who serve you"
            subtitle="Our management committee is committed to integrity and responsible governance."
          />
          <div className="flex flex-wrap justify-center gap-6">
            {leadership.map((m) => (
              <div key={m.role} className="w-full sm:w-72 bg-gray-50 rounded-2xl p-8 text-center">
                <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl mx-auto mb-5">
                  {initials(m.name, "PH")}
                </div>
                <h3 className="font-bold text-gray-900">{m.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{m.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className={wrap}>
          <Heading title="In our members’ words" />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <figure key={i} className="bg-white rounded-2xl p-8 flex flex-col shadow-sm">
                <Quote className="text-accent mb-5" size={36} />
                <blockquote className="text-lg text-gray-700 leading-relaxed mb-8 flex-1">{t.quote}</blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                    {initials(t.name, "M")}
                  </span>
                  <span>
                    <span className="block font-semibold text-gray-900">{t.name}</span>
                    <span className="block text-sm text-gray-500">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative isolate py-28 text-center text-white">
        <Photo file="cta.jpg" className="absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-primary-dark/80" />
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5">Ready to join us?</h2>
          <p className="text-lg text-white/90 mb-10">
            Become part of a cooperative that puts members first.
          </p>
          <Link to="/membership" className={`inline-block ${solid}`}>Join PHI-MCSL today</Link>
        </div>
      </section>
    </>
  );
}