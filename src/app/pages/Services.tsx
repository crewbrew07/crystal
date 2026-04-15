import { motion } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Hammer, Droplets, PaintBucket, Box, Wrench, CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router";

const services = [
  {
    icon: Hammer,
    title: "Swimming Pools â€” Turnkey Projects",
    sub: "Concept to Completion",
    description: "Complete pool construction service from concept to completion. Our turnkey approach covers every step â€” initial site survey, design, structural construction, glass mosaic tiling, filtration installation, and final handover.",
    features: ["Site survey & custom 3D design", "RCC / Shotcrete structural construction", "Glass mosaic tiling & deck finishing", "Filtration, plumbing, and LED lighting", "Pool automation & smart controls", "Post-handover owner training & support"],
    image: "https://images.unsplash.com/photo-1767555026411-76a6aaa3f3ef?w=900&q=80",
    accent: "#00CFFF",
  },
  {
    icon: Sparkles,
    title: "Filtration & Accessories",
    sub: "Crystal Clear Water Daily",
    description: "Supply, installation, and maintenance of complete filtration systems ensuring crystal clear water every day. We carry top-mount and side-mount sand filters, cartridge filters, UV disinfection systems, and commercial-grade pumps.",
    features: ["Sand filtration systems (top & side mount)", "UV disinfection & chemical dosing", "Pool pumps & variable-speed motors", "Automated water quality controls", "Regular maintenance & servicing", "Import-grade international brands"],
    image: "https://images.unsplash.com/photo-1749224725848-a450483cd75d?w=900&q=80",
    accent: "#4DE8FF",
  },
  {
    icon: Droplets,
    title: "Waterfall & Fountain Installations",
    sub: "Elegant Water Features",
    description: "Design and installation of stunning water features â€” commercial and residential â€” that transform any space into a serene aquatic environment. From natural rock waterfalls to illuminated commercial fountains.",
    features: ["Natural rock & sheer descent waterfalls", "Laminor deck jets & water blades", "Commercial fountain systems", "Illuminated & smart-controlled features", "Retrofitting to existing pools", "Fully recirculating systems â€” zero waste"],
    image: "https://images.unsplash.com/photo-1759805583363-87fdee48b581?w=900&q=80",
    accent: "#0099CC",
  },
  {
    icon: PaintBucket,
    title: "Pool Tiles â€” Glass Mosaic",
    sub: "India's Widest Range",
    description: "Crystal Pools is a leading manufacturer and supplier of a wide range of glass mosaic pool tiles in India. From vibrant blues and greens to custom patterns and mixed palettes â€” for new builds and renovations alike.",
    features: ["Widest range of glass mosaic tiles in India", "Ceramic & anti-slip pool deck tiles", "Custom tile patterns & mixed palettes", "Adhesive, grout & installation service", "Supply for new pools and renovations", "Available at all 9 branch offices"],
    image: "https://images.unsplash.com/photo-1758482355865-af58a68e0c68?w=900&q=80",
    accent: "#00CFFF",
  },
  {
    icon: Box,
    title: "Products & Pool Equipment",
    sub: "Import-Grade Accessories",
    description: "High-quality swimming pool accessories and maintenance equipment imported and supplied across India. Available for hotels, clubs, resorts, and homeowners at all branch offices.",
    features: ["Vacuum heads & flexible hoses", "SS algae brushes & telescopic poles", "Leaf nets, skimmers & pool covers", "Test kits, chemicals & dosing equipment", "Water toys & recreation accessories", "Import & export of premium global brands"],
    image: "https://images.unsplash.com/photo-1758530273222-440d6a8b0eea?w=900&q=80",
    accent: "#4DE8FF",
  },
  {
    icon: Wrench,
    title: "Pool Renovation & Maintenance",
    sub: "Restore & Modernise",
    description: "Breathe new life into your existing pool with renovation, modernisation, and ongoing maintenance plans. Swift response to service and repair needs after handover.",
    features: ["Surface resurfacing & replastering", "Glass mosaic tile replacement & upgrade", "Equipment & lighting modernisation", "Filtration system overhaul", "Annual maintenance care plans", "24/7 emergency support line"],
    image: "https://images.unsplash.com/photo-1585156140347-eb5e94dfe4f1?w=900&q=80",
    accent: "#0099CC",
  },
];

export function Services() {
  return (
    <div>
      {/* â”€â”€ HERO â”€â”€ */}
      <section className="relative overflow-hidden" style={{ height: "70vh", minHeight: 500, background: "#060f22" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src="https://images.unsplash.com/photo-1758482355865-af58a68e0c68?w=1600&q=80" alt="Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(6,15,34,0.4) 0%, rgba(6,15,34,0.75) 60%, rgba(6,15,34,0.97) 100%)" }} />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.span initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="tag mb-5 inline-block">What We Offer</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl text-white mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}>
            Complete <span className="gradient-text">Aquatic</span><br />Solutions
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="text-white/60 text-lg max-w-xl">Turnkey pools to filtration systems, tiles, fountains and beyond â€” all under one roof.</motion.p>
        </div>
      </section>

      {/* â”€â”€ SERVICES DETAIL â”€â”€ */}
      <section className="py-8" style={{ background: "#06101f" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="space-y-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8 }}
                className={`grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden ${i % 2 === 1 ? "" : ""}`}
                style={{ border: "1px solid rgba(0,207,255,0.12)", background: "rgba(255,255,255,0.02)" }}
              >
                {/* Image */}
                <div className={`relative overflow-hidden ${i % 2 === 1 ? "md:order-2" : ""}`} style={{ height: 420 }}>
                  <ImageWithFallback src={svc.image} alt={svc.title} className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,207,255,0.08) 0%, transparent 50%)" }} />
                  <div className="absolute top-6 left-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/20"
                      style={{ background: "rgba(0,207,255,0.2)", backdropFilter: "blur(12px)" }}>
                      <svc.icon className="w-6 h-6 text-[#00CFFF]" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-10 flex flex-col justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="text-[#00CFFF] text-xs font-bold tracking-widest uppercase mb-2">{svc.sub}</div>
                  <h2 className="text-2xl md:text-3xl text-white font-bold mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>{svc.title}</h2>
                  <p className="text-white/55 text-sm leading-relaxed mb-6">{svc.description}</p>
                  <ul className="space-y-2.5">
                    {svc.features.map((f, fi) => (
                      <motion.li key={fi} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: fi * 0.08 }}
                        className="flex items-center gap-3 text-white/70 text-sm">
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#00CFFF]" />
                        {f}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ CTA â”€â”€ */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#030c1d" }}>
        <div className="absolute inset-0 animated-gradient opacity-60" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(0,207,255,0.1) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="tag mb-6 inline-block">Get Started</span>
            <h2 className="text-4xl md:text-5xl text-white mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>
              Need a <span className="gradient-text">Custom Solution?</span>
            </h2>
            <p className="text-white/55 text-lg mb-10">We'll create a tailored package for your needs and budget. Free site visit with zero obligation.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/quote">
                <motion.button whileHover={{ scale: 1.05, y: -2 }} className="btn-crystal">
                  Book Free Site Visit <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button whileHover={{ scale: 1.04, y: -2 }} className="btn-outline">
                  Talk to Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

