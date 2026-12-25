import { Check, Eye, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { org, values, objectives, leadership } from "../data/content";

// Cohesive corporate/cooperative Unsplash photos.
// Swap any ID later for your own image, e.g. "/images/about-hero.jpg"
const unsplash = (id) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=1800`;
  
  const images = {
    // Hero: modern African business/cooperative meeting — warm, human, trustworthy
    hero: unsplash("1521737604893-d14cc237f11d"),
  
    // Who we are: team seated around a table discussing
    who: unsplash("1556761175-b413da4baf72"),
  
    // Vision & Mission: bright modern office with people planning
    vision: unsplash("1497366811353-6870744d04b2"),
  
    // Objectives: collaborative planning / strategy session
    objectives: unsplash("1552664730-d307ca884978"),
  };

const wrap = "max-w-6xl mx-auto px-6";
const h2 = "text-3xl md:text-4xl font-bold tracking-tight";

function Title({ children, center }) {
  return (
    <div className={center ? "text-center mb-14" : "mb-8"}>
      <div className={`w-12 h-1 bg-accent mb-5 ${center ? "mx-auto" : ""}`} />
      <h2 className={`${h2} text-gray-900`}>{children}</h2>
    </div>
  );
}

function Row({ image, flip, gray, children }) {
  return (
    <section className={`py-16 md:py-24 ${gray ? "bg-gray-50" : "bg-white"}`}>
      <div className={`${wrap} grid md:grid-cols-2 gap-10 md:gap-16 items-center`}>
        <div
          className={`aspect-[4/5] rounded-2xl overflow-hidden shadow-xl bg-primary ${
            flip ? "md:order-2" : ""
          }`}
        >
          <img src={image} alt="" loading="lazy" className="w-full h-full object-cover" />
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  const facts = [
    ["Name", org.name],
    ["Short name", org.shortName],
    ["Location", org.location],
    ["Type", "Multipurpose Cooperative Society"],
    ["Ownership", "Fully member-owned"],
  ];

  return (
    <>
      {/* HERO */}
      {/* HERO */}
<section className="relative isolate min-h-[75vh] flex items-center justify-center text-center text-white">
  <img
    src={images.hero}
    alt="PHI-MCSL team meeting"
    className="absolute inset-0 -z-20 w-full h-full object-cover"
  />
  {/* light overlay only — keeps text readable without covering the image */}
  <div className="absolute inset-0 -z-10 bg-black/30" />

  <div className="max-w-3xl px-6 py-24">
    <span className="inline-block bg-white/15 backdrop-blur border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
      About Us
    </span>
    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6 drop-shadow-lg">
      About {org.shortName}
    </h1>
    <p className="text-lg md:text-xl text-white/95 drop-shadow">
      {org.name} is a registered cooperative society committed to the
      economic and social wellbeing of our members.
    </p>
  </div>
</section>

      {/* WHO WE ARE */}
      <Row image={images.who}>
        <Title>Who we are</Title>
        <p className="text-lg text-gray-600 leading-relaxed mb-4">
          {org.shortName} exists to help members save with discipline, borrow
          with dignity and build lasting security. We are registered, regulated
          and fully member-owned.
        </p>
        <p className="text-gray-600 leading-relaxed mb-8">
          We operate on the principles of self-help, mutual responsibility,
          democracy, equality and solidarity, with members’ interests at the
          centre of every decision.
        </p>
        <dl className="divide-y divide-gray-200 border-y border-gray-200">
          {facts.map(([label, value]) => (
            <div key={label} className="grid grid-cols-3 gap-4 py-3">
              <dt className="font-semibold text-primary">{label}</dt>
              <dd className="col-span-2 text-gray-700">{value}</dd>
            </div>
          ))}
        </dl>
      </Row>

      {/* VISION AND MISSION */}
      <Row image={images.vision} flip gray>
        {[
          [
            Eye,
            "Our vision",
            "To be a leading cooperative society that empowers members to achieve lasting financial security and improved quality of life.",
          ],
          [
            Target,
            "Our mission",
            "To promote thrift, provide accessible credit, deliver cooperative housing, manage sound investments and support the welfare of our members through transparent and accountable governance.",
          ],
        ].map(([Icon, title, text]) => (
          <div
            key={title}
            className="bg-white rounded-2xl p-8 mb-6 last:mb-0 border-l-4 border-accent shadow-sm"
          >
            <Icon className="text-primary mb-4" size={30} />
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>
            <p className="text-gray-600 leading-relaxed">{text}</p>
          </div>
        ))}
      </Row>

      {/* VALUES */}
      <section className="py-20 md:py-28 bg-primary-dark text-white">
        <div className={wrap}>
          <h2 className={`${h2} text-center mb-14`}>Our core values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl p-8 bg-white/10 border-t-4 border-accent"
              >
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-white/80 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBJECTIVES */}
      <Row image={images.objectives}>
        <Title>Our objectives</Title>
        <ul className="space-y-4">
          {objectives.map((o) => (
            <li key={o} className="flex gap-3">
              <Check className="text-primary shrink-0 mt-0.5" size={22} />
              <span className="text-gray-700 leading-relaxed">{o}</span>
            </li>
          ))}
        </ul>
      </Row>

      {/* LEADERSHIP */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className={wrap}>
          <Title center>Management committee</Title>
          <div className="flex flex-wrap justify-center gap-6">
            {leadership.map((m) => (
              <div
                key={m.role}
                className="w-full sm:w-72 bg-white rounded-2xl p-8 text-center shadow-sm"
              >
                <div className="w-24 h-24 rounded-full bg-primary text-white text-2xl font-bold flex items-center justify-center mx-auto mb-5">
                  {m.name.startsWith("[") ? "PH" : m.name.charAt(0)}
                </div>
                <h3 className="font-bold text-gray-900">{m.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{m.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className={`${h2} mb-8`}>Grow with us</h2>
          <Link
            to="/membership"
            className="inline-block px-8 py-4 rounded-lg font-semibold bg-accent text-primary-dark hover:bg-white transition"
          >
            Become a member
          </Link>
        </div>
      </section>
    </>
  );
}