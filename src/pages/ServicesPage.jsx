import {
    PiggyBank, HandCoins, Home as HomeIcon,
    TrendingUp, HeartHandshake, ShoppingCart,
  } from "lucide-react";
  import { Link } from "react-router-dom";
  import { services } from "../data/content";
  
  const iconMap = { PiggyBank, HandCoins, Home: HomeIcon, TrendingUp, HeartHandshake, ShoppingCart };
  
  // Free Unsplash photos. Swap any link for your own, e.g. "/images/loans.jpg"
  const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=1600`;
  const serviceImages = {
    PiggyBank: unsplash("1760657045486-f455ffe66b45"),
    HandCoins: unsplash("1772588627373-729b0f47e5bb"),
    Home: unsplash("1755114203680-d39d95efa82c"),
    TrendingUp: unsplash("1633158829585-23ba8f7c8caf"),
    HeartHandshake: unsplash("1778994023470-584df08d4ea3"),
    ShoppingCart: unsplash("1773858437478-667cca0ed8cf"),
  };
  const headerImage = unsplash("1655758267329-03260e74a860");
  const ctaImage = unsplash("1777428762767-e3a797da389a");
  
  const eligibility = [
    { title: "Registered Members", desc: "Any individual who has completed membership registration and paid the required fees." },
    { title: "Members in Good Standing", desc: "Members who maintain regular savings and contributions as required by the cooperative." },
    { title: "Eligible Beneficiaries", desc: "Where applicable, family members and beneficiaries as defined in cooperative policy." },
  ];
  
  const button = "inline-block px-8 py-4 rounded-lg font-semibold bg-accent text-primary-dark hover:bg-white transition";
  
  export default function ServicesPage() {
    return (
      <>
        {/* HEADER */}
        <section className="relative isolate py-28 md:py-36 text-center text-white bg-primary-dark">
          <img src={headerImage} alt="" className="absolute inset-0 -z-20 w-full h-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-black/60" />
          <div className="max-w-3xl mx-auto px-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">Our services</h1>
            <p className="text-lg md:text-xl text-white/90 mb-10">
              Save, borrow, invest and get support as a member of PHI-MCSL.
            </p>
            {/* Jump links to each service */}
            <div className="flex flex-wrap justify-center gap-3">
              {services.map((s) => (
                <a key={s.id} href={`#service-${s.id}`} className="px-4 py-2 rounded-lg border border-white/50 text-sm font-medium hover:bg-white hover:text-primary-dark transition">
                  {s.title}
                </a>
              ))}
            </div>
          </div>
        </section>
  
        {/* SERVICES: photo and text swap sides */}
        <div>
          {services.map((s, i) => {
            const Icon = iconMap[s.icon];
            const flip = i % 2 === 1;
            return (
              <section key={s.id} id={`service-${s.id}`} className={`scroll-mt-24 py-16 md:py-24 ${flip ? "bg-gray-50" : "bg-white"}`}>
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
                  <div className={`aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-primary ${flip ? "md:order-2" : ""}`}>
                    <img src={serviceImages[s.icon]} alt="" loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                      <Icon size={28} />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">{s.title}</h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">{s.description}</p>
                    <Link to="/membership" className="font-semibold text-primary underline underline-offset-4 hover:text-primary-dark">
                      Join to use this service
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
  
        {/* ELIGIBILITY */}
        <section className="py-20 md:py-28 bg-primary-dark text-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Who can use these services?</h2>
              <p className="text-lg text-white/80">All registered members in good standing.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {eligibility.map((e) => (
                <div key={e.title} className="bg-white text-gray-900 rounded-2xl p-8 border-t-4 border-accent">
                  <h3 className="font-bold text-lg mb-3">{e.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{e.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
  
        {/* CALL TO ACTION */}
        <section className="relative isolate py-28 text-center text-white bg-primary-dark">
          <img src={ctaImage} alt="" loading="lazy" className="absolute inset-0 -z-20 w-full h-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-black/65" />
          <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to become a member?</h2>
            <p className="text-lg text-white/90 mb-8">See how to join and what you need.</p>
            <Link to="/membership" className={button}>Explore membership</Link>
          </div>
        </section>
      </>
    );
  }