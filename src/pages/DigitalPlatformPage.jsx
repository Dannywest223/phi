import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { digitalPlatformFeatures, roadmapPhases } from "../data/content";

const platformFlow = [
  { title: "Register", description: "Complete digital membership registration with your details and documents." },
  { title: "Get your portal", description: "Receive a secure member account for all cooperative records and requests." },
  { title: "Save and contribute", description: "Track monthly savings and contributions in real time with clear statements." },
  { title: "Access services", description: "Apply for loans, join schemes and manage your cooperative benefits digitally." },
];

const memberBenefits = [
  "Access your savings and contribution records anytime",
  "Submit loan and scheme requests without paperwork",
  "Receive clear statements and cooperative updates",
  "Track your membership standing in real time",
];

// Free Unsplash photos. Swap any link for your own, e.g. "/images/portal.jpg"
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1800`;
const images = {
  hero: unsplash("1641057350241-c05da7c70a9f"),
  features: unsplash("1623251606108-512c7c4a3507"),
  flow: unsplash("1709536777126-238639005f7a"),
  members: unsplash("1629893251041-41ebe30772b0"),
};

const wrap = "max-w-6xl mx-auto px-6";
const h2 = "text-3xl md:text-4xl font-bold tracking-tight";
const gold = "inline-block px-8 py-4 rounded-lg font-semibold bg-accent text-primary-dark hover:bg-white transition";

// One zig-zag row: photo on one side, words on the other
function Row({ image, flip, gray, title, children }) {
  return (
    <section className={`py-16 md:py-24 ${gray ? "bg-gray-50" : "bg-white"}`}>
      <div className={`${wrap} grid md:grid-cols-2 gap-10 md:gap-16 items-center`}>
        <div className={`aspect-[4/5] rounded-2xl overflow-hidden shadow-xl bg-primary ${flip ? "md:order-2" : ""}`}>
          <img src={image} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div>
          <div className="w-12 h-1 bg-accent mb-5" />
          <h2 className={`${h2} text-gray-900 mb-8`}>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export default function DigitalPlatformPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate min-h-[75vh] flex items-center justify-center text-center text-white bg-primary-dark">
        <img src={images.hero} alt="" className="absolute inset-0 -z-20 w-full h-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <div className="max-w-3xl px-6 py-24">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6">Your cooperative, going digital</h1>
          <p className="text-lg md:text-xl text-white/90 mb-10">
            PHI-MCSL is building a platform for membership, savings, contributions and cooperative schemes.
          </p>
          <Link to="/membership" className={gold}>Become a member</Link>
        </div>
      </section>

      <Row image={images.features} title="What the platform will do">
        <div className="space-y-5">
          {digitalPlatformFeatures.map((f) => (
            <div key={f.title} className="border-l-4 border-accent pl-5">
              <h3 className="font-bold text-gray-900 mb-1">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </Row>

      <Row image={images.flow} flip gray title="How it will work">
        <ol className="space-y-6">
          {platformFlow.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="w-11 h-11 shrink-0 rounded-full bg-primary text-white font-bold flex items-center justify-center">{i + 1}</span>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Row>

      {/* ROADMAP */}
      <section className="py-20 md:py-28 bg-primary-dark text-white">
        <div className={wrap}>
          <h2 className={`${h2} text-center mb-16`}>Our roadmap</h2>
          <ol className="grid md:grid-cols-3 gap-10">
            {roadmapPhases.map((p) => (
              <li key={p.phase} className="border-t-4 border-accent pt-6">
                <div className="flex justify-between items-center gap-3 mb-3">
                  <span className="font-semibold text-accent">{p.phase}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${p.status === "In Progress" ? "bg-accent text-primary-dark" : "bg-white/10"}`}>
                    {p.status}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                <p className="text-white/80 leading-relaxed">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Row image={images.members} title="What it means for members">
        <ul className="space-y-4 mb-10">
          {memberBenefits.map((item) => (
            <li key={item} className="flex gap-3">
              <Check className="text-primary shrink-0 mt-0.5" size={22} />
              <span className="text-gray-700 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
        <Link to="/membership" className="inline-block px-8 py-4 rounded-lg font-semibold bg-primary text-white hover:bg-primary-dark transition">
          Explore membership
        </Link>
      </Row>
    </>
  );
}