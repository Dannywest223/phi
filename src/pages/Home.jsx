import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2, PiggyBank, HandCoins, Home as HomeIcon,
  TrendingUp, HeartHandshake, ShoppingCart, Quote, ChevronDown, ArrowRight,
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

/* ---------------- ANIMATION STYLES ---------------- */
const styles = `
.rv { opacity: 0; transition: opacity .9s ease, transform .9s cubic-bezier(.16,1,.3,1), filter .9s ease; }
.rv-up    { transform: translate3d(0,48px,0); }
.rv-left  { transform: translate3d(-56px,0,0); }
.rv-right { transform: translate3d(56px,0,0); }
.rv-zoom  { transform: scale(.88); }
.rv-blur  { transform: translate3d(0,24px,0); filter: blur(10px); }
.rv.is-in { opacity: 1; transform: none; filter: none; }

.rv-wipe { opacity: 1; }
.rv-wipe > * { clip-path: inset(100% 0 0 0 round 1rem); transition: clip-path 1.2s cubic-bezier(.77,0,.18,1); transition-delay: inherit; }
.rv-wipe.is-in > * { clip-path: inset(0 0 0 0 round 1rem); }

.line-grow { transform: scaleX(0); transform-origin: left; transition: transform 1.2s cubic-bezier(.77,0,.18,1); transition-delay: inherit; }
.is-in .line-grow { transform: scaleX(1); }

.hero-in { animation: heroIn 1s cubic-bezier(.16,1,.3,1) both; }
@keyframes heroIn { from { opacity: 0; transform: translateY(36px); filter: blur(8px); } to { opacity: 1; transform: none; filter: none; } }

.ken img { animation: ken 18s ease-out both; }
@keyframes ken { from { transform: scale(1.18); } to { transform: scale(1); } }

.zoom img { transition: transform .9s cubic-bezier(.16,1,.3,1); }
.group:hover .zoom img { transform: scale(1.09); }

.float { animation: float 6s ease-in-out infinite; }
@keyframes float { 50% { transform: translateY(-14px); } }

.nudge { animation: nudge 1.8s ease-in-out infinite; }
@keyframes nudge { 50% { transform: translateY(8px); } }

@media (prefers-reduced-motion: reduce) {
  .rv, .rv-wipe > *, .line-grow { opacity: 1 !important; transform: none !important; filter: none !important; clip-path: none !important; transition: none !important; }
  .hero-in, .ken img, .float, .nudge { animation: none !important; }
  .zoom img { transition: none !important; }
}
`;

/* ---------------- ANIMATION HELPERS ---------------- */
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// True once the element has scrolled into view
function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return setInView(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ as: Tag = "div", effect = "up", delay = 0, className = "", children }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`rv rv-${effect} ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

// Counts up the first number in values like "500+" or "₦2M". Other text is shown as it is.
function CountUp({ value }) {
  const text = String(value);
  const [ref, inView] = useInView();
  const match = text.match(/^([^\d[]*)(\d[\d,]*)(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const looksLikeYear = /^(19|20)\d\d$/.test(text);
  const animate = Boolean(match) && !looksLikeYear && !reducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !animate) return;
    let frame;
    let start;
    const tick = (time) => {
      start ??= time;
      const p = Math.min((time - start) / 1800, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, animate, target]);

  const shown = animate
    ? `${match[1]}${match[2].includes(",") ? n.toLocaleString("en-NG") : n}${match[3]}`
    : text;

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

// Scroll progress bar, parallax backgrounds and hero fade
function useScrollEffects() {
  const progress = useRef(null);
  useEffect(() => {
    let frame = 0;
    const still = reducedMotion();
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      const max = document.documentElement.scrollHeight - height;
      if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (still) return;

      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax);
        const box = el.parentElement.getBoundingClientRect();
        const offset = el.dataset.fromTop ? y : box.top + box.height / 2 - height / 2;
        el.style.transform = `translate3d(0, ${offset * speed}px, 0)`;
      });

      const hero = document.querySelector("[data-hero-fade]");
      if (hero) hero.style.opacity = Math.max(1 - y / (height * 0.75), 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return progress;
}

/* ---------------- SHARED PIECES ---------------- */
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

const button = "px-8 py-4 rounded-lg font-semibold transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
const solid = `${button} bg-accent text-primary-dark hover:bg-white`;
const ghost = `${button} border-2 border-white/70 text-white hover:bg-white/10`;
const wrap = "max-w-7xl mx-auto px-6";
const initials = (name, fallback) => (name.startsWith("[") ? fallback : name.charAt(0));
const delayStyle = (ms) => ({ animationDelay: `${ms}ms` });

function Heading({ title, subtitle }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-14">
      <Reveal effect="zoom">
        <div className="w-12 h-1 bg-accent mx-auto mb-5" />
      </Reveal>
      <Reveal effect="blur" delay={100}>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={220}>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------- PAGE ---------------- */
export default function Home() {
  const progress = useScrollEffects();

  return (
    <>
      <style>{styles}</style>

      {/* Scroll progress bar */}
      <div ref={progress} aria-hidden="true" className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[60]" style={{ transform: "scaleX(0)" }} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden min-h-[88vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 -z-20" data-parallax="0.35" data-from-top="true">
          <Photo file="hero.jpg" className="ken w-full h-full" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />
        <div className="max-w-4xl px-6 pt-20 pb-36" data-hero-fade>
          <p className="hero-in font-medium text-white/90 mb-5" style={delayStyle(100)}>
            Port Harcourt Integrated Multipurpose Cooperative Society Ltd
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            <span className="hero-in block" style={delayStyle(300)}>Save together.</span>
            <span className="hero-in block text-accent" style={delayStyle(550)}>Grow together.</span>
          </h1>
          <p className="hero-in text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10" style={delayStyle(800)}>
            A member-owned cooperative where your savings build your future and
            help is close when you need it.
          </p>
          <div className="hero-in flex flex-wrap justify-center gap-4" style={delayStyle(1000)}>
            <Link to="/membership" className={solid}>Become a member</Link>
            <Link to="/services" className={ghost}>Explore services</Link>
          </div>
        </div>
        <ChevronDown aria-hidden="true" className="nudge absolute bottom-20 left-1/2 -ml-4 text-white/80" size={32} />
      </section>

      {/* STATS: card overlapping the hero */}
      <section className="relative z-10 -mt-16">
        <Reveal effect="zoom" className="max-w-5xl mx-auto px-6">
          <dl className="bg-white rounded-2xl shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-y-8 p-8 border-t-4 border-accent">
            {quickStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse text-center px-3">
                <dt className="text-sm text-gray-500 mt-1">{s.label}</dt>
                <dd className="text-3xl md:text-4xl font-bold text-primary">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ABOUT */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div className={`${wrap} grid lg:grid-cols-2 gap-16 items-center`}>
          <div className="relative pb-16 pr-12">
            <Reveal effect="wipe">
              <Photo file="about.jpg" alt="A jar of coins with a young plant" className="aspect-[4/5] rounded-2xl" />
            </Reveal>
            <Reveal effect="zoom" delay={500} className="absolute bottom-0 right-0 w-1/2">
              <div className="float">
                <Photo file="about-2.jpg" alt="A modern home" className="aspect-square rounded-2xl border-8 border-white shadow-xl" />
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal effect="right">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-6">
                Owned by members, run for members.
              </h2>
            </Reveal>
            <Reveal effect="right" delay={120}>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                PHI-MCSL helps members build a saving habit, access fair loans and
                plan for the long term. We are registered, regulated and fully
                member-owned.
              </p>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-6">
              {trustPillars.map((t, i) => (
                <Reveal key={t.title} delay={200 + i * 130} className="flex gap-3">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="font-semibold text-gray-900">{t.title}</h3>
                    <p className="text-sm text-gray-600">{t.description}</p>
                  </div>
                </Reveal>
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
            {services.map((s, i) => {
              const Icon = iconMap[s.icon];
              return (
                <Reveal key={s.id} delay={(i % 3) * 150}>
                  <article className="group h-full bg-white rounded-2xl overflow-hidden border border-gray-100 transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                    <Photo file={serviceImages[s.icon]} className="zoom h-56" />
                    <div className="relative p-8 pt-12">
                      <div className="absolute -top-8 left-8 w-16 h-16 rounded-2xl bg-primary text-white border-4 border-white flex items-center justify-center transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-primary-dark">
                        <Icon size={26} />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{s.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="text-center mt-12">
            <Link to="/services" className="group inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              View all services
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ROADMAP: dark timeline */}
      <section className="py-20 md:py-28 bg-primary-dark text-white overflow-hidden">
        <div className={wrap}>
          <Reveal effect="blur" className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Our digital roadmap</h2>
            <p className="text-white/80 text-lg">
              We start with this website and grow into a full digital cooperative platform.
            </p>
          </Reveal>
          <ol className="grid md:grid-cols-3 gap-10">
            {roadmapPhases.map((p, i) => (
              <Reveal as="li" key={p.phase} delay={i * 350}>
                <div className="line-grow h-1 bg-accent mb-6" />
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-semibold text-accent">{p.phase}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${p.status === "In Progress" ? "bg-accent text-primary-dark" : "bg-white/10"}`}>
                    {p.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-white/75 leading-relaxed">{p.description}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="text-center mt-12">
            <Link to="/digital-platform" className="text-accent font-semibold hover:underline">
              Learn about the digital platform
            </Link>
          </Reveal>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="py-20 md:py-28 bg-white">
        <div className={wrap}>
          <Heading title="The people who serve you"
            subtitle="Our management committee is committed to integrity and responsible governance."
          />
          <div className="flex flex-wrap justify-center gap-6">
            {leadership.map((m, i) => (
              <Reveal key={m.role} effect="zoom" delay={(i % 4) * 130} className="w-full sm:w-72">
                <div className="group h-full bg-gray-50 rounded-2xl p-8 text-center transition duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-xl">
                  <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center font-bold text-2xl mx-auto mb-5 ring-0 ring-accent transition-all duration-500 group-hover:ring-4 group-hover:scale-105">
                    {initials(m.name, "PH")}
                  </div>
                  <h3 className="font-bold text-gray-900">{m.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{m.role}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{m.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-gray-50 overflow-hidden">
        <div className={wrap}>
          <Heading title="In our members’ words" />
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={i} effect={["left", "up", "right"][i % 3]} delay={(i % 3) * 150}>
                <figure className="h-full bg-white rounded-2xl p-8 flex flex-col shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl">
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="relative isolate overflow-hidden py-28 text-center text-white">
        <div className="absolute -inset-y-32 inset-x-0 -z-20" data-parallax="-0.2">
          <Photo file="cta.jpg" className="w-full h-full" />
        </div>
        <div className="absolute inset-0 -z-10 bg-primary-dark/80" />
        <Reveal effect="zoom" className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5">Ready to join us?</h2>
          <p className="text-lg text-white/90 mb-10">
            Become part of a cooperative that puts members first.
          </p>
          <Link to="/membership" className={`inline-block ${solid}`}>Join PHI-MCSL today</Link>
        </Reveal>
      </section>
    </>
  );
}