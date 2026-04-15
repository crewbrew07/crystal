import { Link } from "react-router";
import { Waves, Instagram, Youtube, Phone, Mail, MapPin, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
];

const services = [
  "Pool Construction",
  "Filtration & Accessories",
  "Waterfalls & Fountains",
  "Glass Mosaic Tiles",
  "Products & Equipment",
  "Renovation & Maintenance",
];

export function Footer() {
  return (
    <footer style={{ background: "#030c1d", borderTop: "1px solid rgba(0,207,255,0.08)" }}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #00CFFF, #0066AA)" }}>
                <Waves className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>Crystal Pools</span>
            </Link>
            <p className="text-white/45 text-sm leading-relaxed mb-6">
              India's #1 Swimming Pool Contractor. Building world-class pools since 1992 â€” 2000+ pools, 9 branches, 25+ years of excellence.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "https://instagram.com/crystalpoolspune", label: "Instagram" },
                { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
              ].map((s, i) => (
                <motion.a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }} aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                  style={{ background: "rgba(0,207,255,0.08)", border: "1px solid rgba(0,207,255,0.15)" }}>
                  <s.icon className="w-4 h-4 text-[#00CFFF]" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5" style={{ fontFamily: "'Syne', sans-serif" }}>Navigation</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>
                    <motion.span whileHover={{ x: 4 }} className="flex items-center gap-2 text-white/45 hover:text-[#00CFFF] text-sm transition-colors">
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                      {l.label}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5" style={{ fontFamily: "'Syne', sans-serif" }}>Services</h3>
            <ul className="space-y-2.5">
              {services.map((s, i) => (
                <li key={i}>
                  <Link to="/services">
                    <motion.span whileHover={{ x: 4 }} className="text-white/45 hover:text-[#00CFFF] text-sm transition-colors block">
                      {s}
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5" style={{ fontFamily: "'Syne', sans-serif" }}>Contact</h3>
            <div className="space-y-4">
              {[
                { icon: MapPin, text: "Sr. No. 10/1/1, Karve Nagar, Dhayari, Pune â€“ 411 041" },
                { icon: Phone, text: "+91 95525 26371 Â· (020) 24690602", href: "tel:+919552526371" },
                { icon: Mail, text: "crystal@crystalpools.in", href: "mailto:crystal@crystalpools.in" },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-3">
                  <c.icon className="w-4 h-4 text-[#00CFFF] flex-shrink-0 mt-0.5" />
                  {c.href ? (
                    <a href={c.href} className="text-white/45 hover:text-white text-sm leading-relaxed transition-colors">{c.text}</a>
                  ) : (
                    <span className="text-white/45 text-sm leading-relaxed">{c.text}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link to="/quote">
                <motion.button whileHover={{ scale: 1.04, y: -1 }} className="btn-crystal text-sm px-5 py-2.5">
                  Free Site Visit
                </motion.button>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(0,207,255,0.07)" }}>
          <p className="text-white/30 text-xs">Â© {new Date().getFullYear()} Crystal Swimming Pools. All rights reserved.</p>
          <p className="text-white/20 text-xs">Est. 1992 Â· India's #1 Pool Contractor Â· 2000+ Pools Delivered</p>
        </div>
      </div>
    </footer>
  );
}

