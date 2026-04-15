import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { MapPin, Phone, Mail, Clock, ArrowRight, MessageCircle } from "lucide-react";
import { useState } from "react";

const branches = [
  { city: "Pune (HQ)", address: "Sr. No. 10/1/1, Near Panchganga Hospital, Opp. Chandralok Society, Karve Nagar, Dhayari, Pune â€“ 411 041" },
  { city: "Mumbai", address: "Maharashtra" },
  { city: "Nashik", address: "Maharashtra" },
  { city: "Alibag", address: "Raigad District, Maharashtra" },
  { city: "Rajasthan", address: "North India Office" },
  { city: "Kolhapur", address: "Maharashtra" },
  { city: "Goa", address: "Goa State Office" },
];

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = `w-full px-4 py-3.5 rounded-xl text-white text-sm placeholder-white/30 outline-none transition-all focus:ring-1`;
  const inputStyle = { background: "rgba(0,207,255,0.05)", border: "1px solid rgba(0,207,255,0.2)", focusRingColor: "#00CFFF" };

  return (
    <div style={{ background: "#06101f" }}>
      {/* â”€â”€ HERO â”€â”€ */}
      <section className="relative overflow-hidden" style={{ height: "65vh", minHeight: 460, background: "#060f22" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src="https://images.unsplash.com/photo-1759805583363-87fdee48b581?w=1600&q=80" alt="Contact" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(6,15,34,0.3) 0%, rgba(6,15,34,0.7) 60%, rgba(6,15,34,0.97) 100%)" }} />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.span initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="tag mb-5 inline-block">Let's Talk</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl text-white mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}>
            Contact <span className="gradient-text">Us</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="text-white/60 text-lg max-w-lg">Reach out to India's #1 Swimming Pool Contractor. Free site visit â€” no obligation.</motion.p>
        </div>
      </section>

      {/* â”€â”€ CONTACT SECTION â”€â”€ */}
      <section className="py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <h2 className="text-3xl md:text-4xl text-white mb-2" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>
                Send Us a Message
              </h2>
              <p className="text-white/50 text-sm mb-8">We'll get back to you within 24 hours.</p>

              {sent && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="mb-6 px-5 py-4 rounded-xl text-sm text-white font-medium"
                  style={{ background: "rgba(0,207,255,0.15)", border: "1px solid rgba(0,207,255,0.4)" }}>
                  âœ“ Message sent! We'll be in touch shortly.
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-white/50 text-xs font-semibold tracking-wider uppercase mb-2 block">Full Name *</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleChange}
                      className={inputClass} style={inputStyle as React.CSSProperties} placeholder="Rajesh Mehta" />
                  </div>
                  <div>
                    <label className="text-white/50 text-xs font-semibold tracking-wider uppercase mb-2 block">Phone *</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                      className={inputClass} style={inputStyle as React.CSSProperties} placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div>
                  <label className="text-white/50 text-xs font-semibold tracking-wider uppercase mb-2 block">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange}
                    className={inputClass} style={inputStyle as React.CSSProperties} placeholder="your@email.com" />
                </div>
                <div>
                  <label className="text-white/50 text-xs font-semibold tracking-wider uppercase mb-2 block">Service Required</label>
                  <select name="subject" value={formData.subject} onChange={handleChange}
                    className={inputClass} style={{ ...inputStyle as React.CSSProperties, color: formData.subject ? "white" : "rgba(255,255,255,0.3)" }}>
                    <option value="">Select a service...</option>
                    <option value="new-pool">New Pool Construction</option>
                    <option value="renovation">Pool Renovation</option>
                    <option value="filtration">Filtration & Accessories</option>
                    <option value="waterfall">Waterfall & Fountain</option>
                    <option value="tiles">Pool Tiles</option>
                    <option value="products">Products & Equipment</option>
                    <option value="maintenance">Service & Maintenance</option>
                    <option value="other">Other / General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="text-white/50 text-xs font-semibold tracking-wider uppercase mb-2 block">Message *</label>
                  <textarea name="message" required value={formData.message} onChange={handleChange} rows={5}
                    className={inputClass} style={inputStyle as React.CSSProperties} placeholder="Tell us about your project, location, and requirements..." />
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                  className="btn-crystal w-full justify-center text-base py-4">
                  Send Message <ArrowRight className="w-5 h-5" />
                </motion.button>
              </form>
            </motion.div>

            {/* Right Panel */}
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-5">
              {[
                { icon: MapPin, title: "Headquarters", content: "Sr. No. 10/1/1, Near Panchganga Hospital, Opp. Chandralok Society, Karve Nagar, Dhayari, Pune â€“ 411 041, Maharashtra, India" },
                { icon: Phone, title: "Call Us", content: "(020) 24690602  Â·  +91 95525 26371\nMobile / WhatsApp available" },
                { icon: Mail, title: "Email Us", content: "crystal@crystalpools.in" },
                { icon: Clock, title: "Business Hours", content: "Mon â€“ Fri: 10:00 AM â€“ 6:00 PM\nSat: 10:00 AM â€“ 3:00 PM\nSun: Closed (WhatsApp for urgent needs)" },
              ].map((info, i) => (
                <motion.div key={i} whileHover={{ x: 6 }}
                  className="flex gap-5 p-6 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(0,207,255,0.1)" }}>
                  <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: "rgba(0,207,255,0.12)", border: "1px solid rgba(0,207,255,0.25)" }}>
                    <info.icon className="w-5 h-5 text-[#00CFFF]" />
                  </div>
                  <div>
                    <div className="text-white font-semibold mb-1 text-sm" style={{ fontFamily: "'Syne', sans-serif" }}>{info.title}</div>
                    <div className="text-white/50 text-sm leading-relaxed whitespace-pre-line">{info.content}</div>
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp quick button */}
              <a href="https://wa.me/919552526371" target="_blank" rel="noopener noreferrer">
                <motion.div whileHover={{ scale: 1.02, y: -2 }} className="flex items-center gap-4 p-5 rounded-2xl cursor-pointer"
                  style={{ background: "rgba(37,211,102,0.1)", border: "1px solid rgba(37,211,102,0.25)" }}>
                  <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: "rgba(37,211,102,0.18)" }}>
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">Chat on WhatsApp</div>
                    <div className="text-white/40 text-xs">+91 95525 26371 Â· Instant Response</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#25D366] ml-auto" />
                </motion.div>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* â”€â”€ BRANCHES â”€â”€ */}
      <section className="py-20 border-t" style={{ borderColor: "rgba(0,207,255,0.08)" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 text-center">
            <span className="tag mb-4 inline-block">9 Branch Offices</span>
            <h2 className="text-3xl md:text-4xl text-white" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}>
              We're Across <span className="gradient-text">India</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {branches.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.07 }} whileHover={{ y: -5 }}
                className="rounded-2xl p-5"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(0,207,255,0.1)" }}>
                <MapPin className="w-5 h-5 text-[#00CFFF] mb-3" />
                <div className="text-white font-bold text-sm mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>{b.city}</div>
                <div className="text-white/40 text-xs leading-relaxed">{b.address}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

