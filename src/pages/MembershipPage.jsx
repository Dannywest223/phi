import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { membershipSteps, membershipBenefits } from "../data/content";

const requirements = [
  "Completed membership application form",
  "Valid means of identification (NIN, driver's licence or passport)",
  "Passport photograph",
  "Proof of address",
  "Payment of registration and membership fees",
  "Commitment to regular savings and contributions",
];

// Free Unsplash photos. Swap any link for your own, e.g. "/images/join.jpg"
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1800`;
const images = {
  hero: unsplash("1745808930196-e03bf5fe6c02"),
  steps: unsplash("1785108582166-933ba80037fe"),
  requirements: unsplash("1768839724098-d2541fe1311d"),
  benefits: unsplash("1607863680198-23d4b2565df0"),
  cta: unsplash("1775239889578-dbac5c8999a5"),
};

const button = "inline-block px-8 py-4 rounded-lg font-semibold transition";
const gold = `${button} bg-accent text-primary-dark hover:bg-white`;

// One zig-zag row: photo on one side, words on the other
function Row({ id, image, flip, title, children }) {
  return (
    <section id={id} className={`scroll-mt-24 py-16 md:py-24 ${flip ? "bg-gray-50" : "bg-white"}`}>
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className={`aspect-[4/5] rounded-2xl overflow-hidden shadow-xl bg-primary ${flip ? "md:order-2" : ""}`}>
          <img src={image} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div>
          <div className="w-12 h-1 bg-accent mb-5" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-8">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

function Checklist({ items }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <Check className="text-primary shrink-0 mt-0.5" size={22} />
          <span className="text-gray-700 leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function MembershipPage() {
  return (
    <>
      {/* HERO: full photo, centred words */}
      <section className="relative isolate min-h-[75vh] flex items-center justify-center text-center text-white bg-primary-dark">
        <img src={images.hero} alt="" className="absolute inset-0 -z-20 w-full h-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/55" />
        <div className="max-w-3xl px-6 py-24">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6">Your membership starts here</h1>
          <p className="text-lg md:text-xl text-white/90 mb-10">
            Join PHI-MCSL and access savings, credit, housing, investment and welfare opportunities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact" className={gold}>Contact us to join</Link>
            <a href="#how-to-join" className={`${button} border-2 border-white/70 hover:bg-white/10`}>See the steps</a>
          </div>
        </div>
      </section>

      <Row id="how-to-join" image={images.steps} title="How to join">
        <ol className="space-y-6">
          {membershipSteps.map((s) => (
            <li key={s.step} className="flex gap-4">
              <span className="w-11 h-11 shrink-0 rounded-full bg-primary text-white font-bold flex items-center justify-center">{s.step}</span>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Row>

      <Row flip image={images.requirements} title="What to bring">
        <Checklist items={requirements} />
      </Row>

      <Row image={images.benefits} title="What you gain as a member">
        <Checklist items={membershipBenefits} />
      </Row>

      {/* CALL TO ACTION */}
      <section className="relative isolate py-28 text-center text-white bg-primary-dark">
        <img src={images.cta} alt="" loading="lazy" className="absolute inset-0 -z-20 w-full h-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to join?</h2>
          <p className="text-lg text-white/90 mb-8">Speak with the secretariat to begin your registration.</p>
          <Link to="/contact" className={gold}>Contact us to join</Link>
        </div>
      </section>
    </>
  );
}