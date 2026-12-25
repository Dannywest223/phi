import { useState } from "react";
import { MapPin, Mail, Phone, Clock, Send } from "lucide-react";
import { org, pageHeroes } from "../data/content";

// Single cohesive photo — swap for your own later ("/images/secretariat.jpg")
const PHOTO =
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1600";

const field =
  "w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition text-gray-800";
const label = "block text-sm font-semibold text-gray-700 mb-2";

export default function ContactPage() {
  const [opened, setOpened] = useState(false);
  const hero = pageHeroes.contact;

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${org.email}?subject=${encodeURIComponent(
      data.get("subject")
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  const details = [
    { icon: MapPin, title: "Address", value: org.location },
    { icon: Mail, title: "Email", value: org.email },
    { icon: Phone, title: "Phone", value: org.phone },
    { icon: Clock, title: "Office Hours", value: "Mon – Fri · 9:00 AM – 4:00 PM" },
  ];

  return (
    <>
      {/* ===== CENTERED HERO ===== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary-light text-white">
        {/* Decorative glow circles */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] border border-white/5 rounded-full" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-32 text-center">
          <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur border border-white/20 px-5 py-2 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            {hero.badge}
          </span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
            {hero.titleLine1}{" "}
            <span className="block bg-gradient-to-r from-accent to-yellow-300 bg-clip-text text-transparent">
              {hero.titleAccent}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* ===== OVERLAPPING CONTACT CARDS ===== */}
      <section className="relative z-20 -mt-20 px-6">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {details.map((d) => (
            <div
              key={d.title}
              className="group bg-white rounded-2xl p-6 shadow-xl shadow-black/5 border border-gray-100 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <d.icon size={24} />
              </div>
              <h2 className="font-bold text-gray-900 mb-1.5">{d.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed break-words">
                {d.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== PHOTO + FORM ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          {/* Centered section heading */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-semibold uppercase tracking-wide text-sm">
              Send a Message
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              We'd love to hear from you.
            </h2>
            <p className="text-gray-600 mt-3">
              Fill the form below and our team will get back to you shortly.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-10 items-center">
            {/* Photo column (2/5) */}
            <div className="md:col-span-2 relative">
              <div className="absolute -inset-3 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl rotate-2" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={PHOTO}
                  alt="PHI-MCSL Secretariat"
                  loading="lazy"
                  className="w-full h-[30rem] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="font-bold">PHI-MCSL Secretariat</div>
                  <div className="text-sm text-white/80">
                    Serving members with integrity.
                  </div>
                </div>
              </div>
            </div>

            {/* Form column (3/5) */}
            <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className={label}>Full name</label>
                  <input id="name" name="name" required className={field} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className={label}>Email</label>
                  <input id="email" name="email" type="email" required className={field} placeholder="you@email.com" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className={label}>Subject</label>
                <select id="subject" name="subject" className={field}>
                  {[
                    "Membership Enquiry",
                    "Loan Enquiry",
                    "Housing Scheme",
                    "Investment",
                    "Welfare Support",
                    "Other",
                  ].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className={label}>Message</label>
                <textarea id="message" name="message" rows={5} required className={field} placeholder="How can we help?" />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-xl font-semibold hover:bg-primary-dark transition shadow-lg shadow-primary/20"
              >
                <Send size={18} />
                Send by email
              </button>

              {opened && (
                <p role="status" className="text-sm text-gray-700 bg-primary/5 border border-primary/10 rounded-xl p-4">
                  Your email app should open. Press send there to deliver your message.
                  If nothing opens, email us at{" "}
                  <span className="font-semibold text-primary">{org.email}</span>.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ===== MAP ===== */}
      <section className="bg-primary-dark text-white text-center pt-20">
        <div className="max-w-2xl mx-auto px-6 pb-12">
          <span className="text-accent font-semibold uppercase tracking-wide text-sm">
            Find Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-3 mb-4">
            Visit the secretariat
          </h2>
          <p className="text-lg text-white/80">
            We're open Monday to Friday, 9:00 AM to 4:00 PM.
          </p>
        </div>
        <iframe
          title="Map to PHI-MCSL"
          src={`https://www.google.com/maps?q=${encodeURIComponent(org.location)}&output=embed`}
          loading="lazy"
          className="w-full h-96 border-0"
        />
      </section>
    </>
  );
}