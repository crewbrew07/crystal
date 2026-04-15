import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { AnimatedCounter } from "../components/AnimatedCounter";
import {
  ArrowRight, ChevronDown, Star, Shield, Award, Clock,
  Users, CheckCircle2, Waves, Droplets, Layers, Zap, Phone, Quote,
} from "lucide-react";
import { useRef, useState } from "react";

const services = [
  {
    icon: Waves,
    title: "Turnkey Pool Projects",
    sub: "Concept to Completion",
    desc: "Complete design, engineering, construction, tiling, filtration & handover â€” under one roof.",
    img: "https://images.unsplash.com/photo-1767555026411-76a6aaa3f3ef?w=800&q=80",
    color: "#00CFFF",
  },
  {
    icon: Droplets,
    title: "Filtration Systems",
    sub: "Crystal Clear Water Daily",
    desc: "Sand filters, UV disinfection, chemical dosing, variable-speed pumps & smart controls.",
    img: "https://images.unsplash.com/photo-1749224725848-a450483cd75d?w=800&q=80",
    color: "#4DE8FF",
  },
  {
    icon: Zap,
    title: "Waterfalls & Fountains",
    sub: "Elegant Water Features",
    desc: "Natural rock waterfalls, sheer descents, deck jets & illuminated commercial fountains.",
    img: "https://images.unsplash.com/photo-1759805583363-87fdee48b581?w=800&q=80",
    color: "#0099CC",
  },
  {
    icon: Layers,
    title: "Glass Mosaic Tiles",
    sub: "India's Widest Range",
    desc: "Premium glass mosaic pool tiles â€” custom patterns, anti-slip decks, vibrant palettes.",
    img: "https://images.unsplash.com/photo-1758482355865-af58a68e0c68?w=800&q=80",
    color: "#00CFFF",
  },
  {
    icon: Award,
    title: "Products & Equipment",
    sub: "Import-Grade Accessories",
    desc: "International brand equipment â€” vacuums, pumps, chemicals, test kits & pool covers.",
    img: "https://images.unsplash.com/photo-1758530273222-440d6a8b0eea?w=800&q=80",
    color: "#4DE8FF",
  },
];

const poolTypes = [
  { title: "Private Swimming Pools",     tag: "Residential",      desc: "Private swimming pools are usually smaller than public pools, tailored for comfort, aesthetics and year-round family enjoyment.",       img: "https://images.unsplash.com/photo-1763479142678-8e29f4edb538?w=700&q=80" },
  { title: "Commercial Swimming Pools",  tag: "Hotels & Resorts",  desc: "Crystal Pools has deep expertise with commercial swimming pools for hotels, resorts, clubs and large residential complexes.",           img: "https://images.unsplash.com/photo-1680609989998-6183fcea718b?w=700&q=80" },
  { title: "Recreation Swimming Pools",  tag: "Leisure Centres",   desc: "Public pools are often part of a larger leisure centre or recreational complex, designed for high footfall and safety.",                img: "https://images.unsplash.com/photo-1758612853656-def5033bccb5?w=700&q=80" },
  { title: "Competition Swimming Pools", tag: "FINA Standard",     desc: "A pool may be referred to as fast or slow depending on its physical layout — we build to international competition standards.",         img: "https://images.unsplash.com/photo-1655313219436-0327ee320e7c?w=700&q=80" },
  { title: "Vanishing Edge Pools",       tag: "Infinity Effect",   desc: "Vanishing edge pools produce a stunning visual effect of water extending to the horizon — the pinnacle of luxury pool design.",          img: "https://images.unsplash.com/photo-1716801408923-c2149294dad2?w=700&q=80" },
  { title: "Overflow Type Pools",        tag: "Perimeter Overflow",desc: "A perimeter-overflow pool is designed so that water spills over all four walls, creating a mirror-like surface finish.",               img: "https://images.unsplash.com/photo-1759805583363-87fdee48b581?w=700&q=80" },
  { title: "Skimmer Type Pools",         tag: "Surface Skimming",  desc: "A skimmer pool pulls water into the filtration system from the pool's surface with a skimming action, keeping it crystal clear.",      img: "https://images.unsplash.com/photo-1749224725848-a450483cd75d?w=700&q=80" },
  { title: "Readymade Swimming Pools",   tag: "FRP / Fiberglass",  desc: "Our readymade FRP pools are factory-built for quick installation with minimal civil work — perfect for tight timelines and budgets.", img: "https://images.unsplash.com/photo-1767555026411-76a6aaa3f3ef?w=700&q=80" },
];

const testimonials = [
  {
    name: "Sunita Kottawar", role: "Homeowner \u00b7 Pune", avatar: "S",
    text: "Right choice if thinking of making a swimming pool! First visit and then the experience \u2014 awesome place to deal for pool design, filters, and everything related. Truly professional at every step.",
    stars: 5, metric: "Client Satisfaction", metricValue: "100%",
  },
  {
    name: "Rajesh Mehta", role: "Resort Developer \u00b7 Nashik", avatar: "R",
    text: "Crystal Pools delivered our resort vanishing-edge pool on time and within budget. The quality at every stage is exceptional \u2014 I would not go anywhere else for future projects.",
    stars: 5, metric: "On-Time Delivery Rate", metricValue: "98%",
  },
  {
    name: "Priya Sharma", role: "Villa Owner \u00b7 Goa", avatar: "P",
    text: "Outstanding workmanship and an incredibly professional team. They guided us through every design decision and the end result is absolutely spectacular. 10/10 \u2014 would recommend to anyone.",
    stars: 5, metric: "Project Success Rate", metricValue: "97%",
  },
];

const stats = [
  { end: 2000, suffix: "+", label: "Pools Constructed", icon: Waves },
  { end: 25, suffix: "+", label: "Years of Excellence", icon: Award },
  { end: 2000, suffix: "+", label: "Happy Clients", icon: Users },
  { end: 9, suffix: "", label: "Branch Offices", icon: CheckCircle2 },
];

function TestimonialsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const [activeIdx, setActiveIdx] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(2, Math.floor(v * 3));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const t = testimonials[activeIdx];

  return (
    /* 300vh = 3 viewports of scroll space, one per review */
    <div ref={containerRef} style={{ height: "300vh", background: "#030c1d" }}>

      {/* sticky viewport — pinned while user scrolls through 300vh */}
      <div
        className="relative flex items-center"
        style={{ position: "sticky", top: 0, height: "100svh", minHeight: 0, overflow: "hidden" }}
      >
        {/* ambient glow */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 60% at 70% 50%, rgba(0,207,255,0.05), transparent)" }} />

        {/* ── main content wrapper — scrollable on very small screens ── */}
        <div className="relative z-10 w-full h-full overflow-y-auto"
          style={{ scrollbarWidth: "none" }}>

          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-16
                          flex flex-col md:grid md:grid-cols-2
                          gap-6 sm:gap-8 md:gap-12 lg:gap-20
                          items-start md:items-center
                          py-16 sm:py-20 md:py-0 md:min-h-[100svh]">

            {/* ── LEFT: static heading ─────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
              <span className="tag mb-3 sm:mb-5 inline-block text-xs sm:text-sm">Client Stories</span>

              <h2
                className="text-2xl xs:text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl
                           text-white leading-[1.1] mb-3 sm:mb-5"
                style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800 }}
              >
                Trusted by{" "}
                <span className="gradient-text">2000+</span>{" "}Clients
                <br />
                <span className="text-white/40">across India.</span>
              </h2>

              <p className="text-white/50 text-sm sm:text-base max-w-xs sm:max-w-sm leading-relaxed mb-6 sm:mb-8 hidden xs:block">
                Real experiences from homeowners, hotels &amp; resort developers who chose Crystal Pools.
              </p>

              {/* progress dots */}
              <div className="flex items-center gap-2 sm:gap-3">
                {testimonials.map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      width: i === activeIdx ? 28 : 10,
                      background: i === activeIdx ? "#00CFFF" : "rgba(255,255,255,0.2)",
                    }}
                    transition={{ duration: 0.35 }}
                    className="h-[3px] rounded-full"
                  />
                ))}
                <span className="text-white/30 text-xs ml-2">
                  {activeIdx + 1}&thinsp;/&thinsp;{testimonials.length}
                </span>
              </div>
            </motion.div>

            {/* ── RIGHT: animated card ──────────────────────── */}
            <div className="w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, y: 56 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -56 }}
                  transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="relative rounded-2xl sm:rounded-3xl overflow-hidden
                             p-4 xs:p-5 sm:p-7 md:p-8 lg:p-10"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(0,207,255,0.18)",
                    boxShadow: "0 24px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
                    backdropFilter: "blur(20px)",
                  }}
                >
                  {/* corner glow */}
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
                    style={{ background: "radial-gradient(circle, rgba(0,207,255,0.08), transparent)", transform: "translate(30%,-30%)" }} />

                  {/* quote + stars row */}
                  <div className="flex items-center justify-between mb-3 sm:mb-5">
                    <Quote className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: "#00CFFF" }} />
                    <div className="flex gap-0.5 sm:gap-1">
                      {Array.from({ length: t.stars }).map((_, s) => (
                        <Star key={s} className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-[#00CFFF] text-[#00CFFF]" />
                      ))}
                    </div>
                  </div>

                  {/* review text — clamped on xs, full on sm+ */}
                  <p className="text-white/80 text-xs xs:text-sm sm:text-base md:text-[17px]
                                leading-relaxed mb-4 sm:mb-6
                                line-clamp-4 xs:line-clamp-5 sm:line-clamp-none">
                    "{t.text}"
                  </p>

                  {/* reviewer */}
                  <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <div
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full
                                 flex items-center justify-center text-white font-bold
                                 text-xs sm:text-sm md:text-base shrink-0"
                      style={{ background: "linear-gradient(135deg,#00CFFF,#0099CC)", boxShadow: "0 0 14px rgba(0,207,255,0.35)" }}
                    >
                      {t.name[0]}
                    </div>
                    <div className="min-w-0">
                      <div className="text-white font-semibold text-xs sm:text-sm md:text-base truncate">{t.name}</div>
                      <div className="text-white/45 text-xs truncate">{t.role}</div>
                    </div>
                  </div>

                  {/* metric row */}
                  <div
                    className="pt-3 sm:pt-5 border-t flex items-center justify-between gap-2"
                    style={{ borderColor: "rgba(255,255,255,0.08)" }}
                  >
                    <span className="text-white/40 text-xs sm:text-sm">{t.metric}</span>
                    <span
                      className="text-white font-bold text-lg sm:text-xl md:text-2xl"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      {t.metricValue}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <div style={{ background: "#06101f" }}>
      {/* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section ref={heroRef} className="relative w-full overflow-hidden"
        style={{ height: "100vh", minHeight: 600, background: "#060f22" }}>

        {/* Hero background photo */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1800&q=85"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Dark overlay so text is readable */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(to bottom, rgba(6,15,34,0.55) 0%, rgba(6,15,34,0.65) 60%, rgba(6,15,34,0.92) 100%)"
        }} />
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at 50% 30%, rgba(0,207,255,0.08) 0%, transparent 65%)"
        }} />

        {/* Hero Content */}
        <motion.div style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
            className="mb-6">
            <span className="tag">Est. 1992 Â· India's #1 Pool Contractor</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl text-white mb-6 max-w-5xl leading-[0.95]"
            style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}
          >
            Where Water Becomes
            <br />
            <span className="gradient-text glow-text">Pure Art</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-white/65 text-lg md:text-xl mb-10 max-w-xl leading-relaxed"
          >
            Crafting world-class swimming pools since 1992. Over 2,000 pools across India â€” private residences to five-star resorts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link to="/quote">
              <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }} className="btn-crystal text-base">
                Get Free Site Visit <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
            <Link to="/gallery">
              <motion.button whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} className="btn-outline text-base">
                View Our Work
              </motion.button>
            </Link>
          </motion.div>

          {/* Quick trust indicators */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 0.8 }}
            className="flex flex-wrap gap-6 justify-center mt-14"
          >
            {[
              { icon: Shield, text: "10-Year Structural Warranty" },
              { icon: CheckCircle2, text: "ISO-Aligned Processes" },
              { icon: Clock, text: "Free Site Visit" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-white/50 text-sm">
                <item.icon className="w-4 h-4 text-[#00CFFF]" />
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
          animate={{ opacity: [0.4, 0.8, 0.4] }} transition={{ duration: 2.5, repeat: Infinity }}
        >
          <span className="text-white/35 text-xs tracking-[0.2em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5 text-[#00CFFF]" />
          </motion.div>
        </motion.div>
      </section>

      {/* â”€â”€ STATS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="py-20 relative overflow-hidden animated-gradient">
        <div className="absolute inset-0 opacity-20"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,207,255,0.3) 0%, transparent 70%)" }} />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl border border-white/15 flex items-center justify-center"
                  style={{ background: "rgba(0,207,255,0.1)" }}>
                  <s.icon className="w-6 h-6 text-[#00CFFF]" />
                </div>
                <div className="text-5xl md:text-6xl font-bold text-white mb-2" style={{ fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em" }}>
                  <AnimatedCounter end={s.end} suffix={s.suffix} />
                </div>
                <div className="text-white/50 text-sm tracking-wide uppercase">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ SERVICES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="py-28" style={{ background: "#06101f" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <span className="tag mb-4 inline-block">What We Do</span>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <h2 className="text-4xl md:text-5xl text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Complete Pool <br /><span className="gradient-text">Solutions</span>
              </h2>
              <Link to="/services">
                <motion.button whileHover={{ x: 4 }} className="flex items-center gap-2 text-[#00CFFF] text-sm font-medium">
                  View All Services <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative rounded-2xl overflow-hidden"
                style={{ height: 340 }}
              >
                <ImageWithFallback src={svc.img} alt={svc.title} className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(4,14,34,0.95) 0%, rgba(4,14,34,0.4) 60%, transparent 100%)" }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,207,255,0.06) 0%, transparent 60%)" }} />

                {/* Top icon */}
                <div className="absolute top-5 left-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/20"
                    style={{ background: "rgba(0,207,255,0.15)", backdropFilter: "blur(10px)" }}>
                    <svc.icon className="w-5 h-5 text-[#00CFFF]" />
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-[#00CFFF] text-xs font-semibold tracking-widest uppercase mb-1 opacity-80">{svc.sub}</div>
                  <h3 className="text-xl text-white font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>{svc.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed line-clamp-2 mb-4">{svc.desc}</p>
                  <Link to="/services">
                    <motion.div className="flex items-center gap-2 text-[#00CFFF] text-sm font-medium"
                      initial={{ x: 0 }} whileHover={{ x: 4 }}>
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </motion.div>
                  </Link>
                </div>

                {/* Hover glow border */}
                <div className="absolute inset-0 rounded-2xl border border-[#00CFFF]/0 group-hover:border-[#00CFFF]/25 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ POOL TYPES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="py-28" style={{ background: "#F8FBFF" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="tag mb-4 inline-block" style={{ color: "#0A1F44", background: "rgba(10,31,68,0.08)", border: "1px solid rgba(10,31,68,0.15)" }}>Pool Types</span>
            <h2 className="text-4xl md:text-5xl text-[#0A1F44] mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
              Types of Swimming Pools{" "}
              <span style={{ color: "#00CFFF" }}>We Construct</span>
            </h2>
            <p className="text-[#0A1F44]/55 text-lg max-w-xl mx-auto">8 pool categories — from intimate private retreats to FINA-standard competition pools</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {poolTypes.map((pt, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl overflow-hidden shadow-lg"
                style={{ minHeight: 300 }}
              >
                {/* image */}
                <div className="absolute inset-0">
                  <ImageWithFallback src={pt.img} alt={pt.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                {/* gradient overlay */}
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(6,15,34,0.96) 0%, rgba(6,15,34,0.6) 50%, rgba(6,15,34,0.1) 100%)" }} />
                {/* text */}
                <div className="relative flex flex-col justify-end h-full p-5">
                  <div className="text-[#00CFFF] text-[10px] font-bold tracking-widest uppercase mb-1.5">{pt.tag}</div>
                  <h3 className="text-white text-base font-bold mb-2 leading-snug" style={{ fontFamily: "'Syne', sans-serif" }}>{pt.title}</h3>
                  <p className="text-white/55 text-xs leading-relaxed line-clamp-3">{pt.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services">
              <motion.button whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-full text-[#0A1F44] font-semibold text-sm border-2 border-[#0A1F44]/20 hover:border-[#00CFFF] hover:text-[#00CFFF] transition-colors">
                Explore All Pool Types <ArrowRight className="inline w-4 h-4 ml-1" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* â”€â”€ PROCESS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="py-28" style={{ background: "#06101f" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="tag mb-4 inline-block">Our Process</span>
            <h2 className="text-4xl md:text-5xl text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
              From Dream to <span className="gradient-text">Reality</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-10 left-[calc(33.3%+24px)] right-[calc(33.3%+24px)] h-px"
              style={{ background: "linear-gradient(90deg, rgba(0,207,255,0.4), rgba(0,207,255,0.8), rgba(0,207,255,0.4))" }} />

            {[
              { n: "01", title: "Consultation & Design", desc: "Free site visit, needs analysis, custom 3D pool design, and 3D visualization with your approval before we begin.", icon: "ðŸŽ¨" },
              { n: "02", title: "Construction & Build", desc: "RCC/Shotcrete structure, premium glass mosaic tiles, filtration systems, LED lighting, and full quality inspections.", icon: "ðŸ—ï¸" },
              { n: "03", title: "Handover & Support", desc: "Complete testing, water balancing, owner training, annual maintenance plans, and 24/7 emergency support.", icon: "ðŸŠ" },
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7 }}
                whileHover={{ y: -6 }}
                className="glass-dark rounded-2xl p-8 relative text-center"
                style={{ border: "1px solid rgba(0,207,255,0.15)" }}
              >
                <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center text-2xl"
                  style={{ background: "rgba(0,207,255,0.12)", border: "1px solid rgba(0,207,255,0.3)" }}>
                  {step.icon}
                </div>
                <div className="absolute top-6 right-6 text-[#00CFFF]/20 text-4xl font-black"
                  style={{ fontFamily: "'Syne', sans-serif" }}>{step.n}</div>
                <h3 className="text-xl text-white font-bold mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>{step.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ TESTIMONIALS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <TestimonialsSection />

      {/* ── ESTEEMED CLIENTS ── */}
      <section className="py-20 overflow-hidden" style={{ background: "#06101f" }}>
        <style>{`
          @keyframes marquee-l { from { transform: translateX(0) } to { transform: translateX(-50%) } }
          @keyframes marquee-r { from { transform: translateX(-50%) } to { transform: translateX(0) } }
          .mq-l { animation: marquee-l 34s linear infinite; }
          .mq-r { animation: marquee-r 28s linear infinite; }
          .mq-row:hover .mq-l,
          .mq-row:hover .mq-r { animation-play-state: paused; }
          .client-card { transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s; }
          .client-card:hover { border-color: rgba(0,207,255,0.55) !important; box-shadow: 0 0 28px rgba(0,207,255,0.18); transform: translateY(-3px); }
        `}</style>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-14 px-6">
          <span className="tag mb-4 inline-block">Trusted By</span>
          <h2 className="text-4xl md:text-5xl text-white mb-3" style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800 }}>
            Our <span className="gradient-text">Esteemed</span> Clients
          </h2>
          <p className="text-white/45 text-base max-w-lg mx-auto">
            Trusted by leading hotels, resorts, real-estate developers and corporates across India.
          </p>
        </motion.div>

        {/* row 1 — left */}
        {(()=>{
          const row1 = [
            { name: "Taj Hotels",        cat: "Hospitality",   init: "T" },
            { name: "Marriott India",    cat: "Hospitality",   init: "M" },
            { name: "Oberoi Group",      cat: "Luxury Hotels", init: "O" },
            { name: "ITC Hotels",        cat: "Hospitality",   init: "I" },
            { name: "Lodha Group",       cat: "Real Estate",   init: "L" },
            { name: "DLF Limited",       cat: "Real Estate",   init: "D" },
            { name: "Godrej Properties", cat: "Real Estate",   init: "G" },
            { name: "Hyatt India",       cat: "Hospitality",   init: "H" },
          ];
          const cards = [...row1, ...row1];
          return (
            <div className="mq-row relative mb-4"
              style={{ maskImage:"linear-gradient(to right,transparent 0%,black 8%,black 92%,transparent 100%)",WebkitMaskImage:"linear-gradient(to right,transparent 0%,black 8%,black 92%,transparent 100%)" }}>
              <div className="mq-l flex gap-4" style={{ width:"max-content" }}>
                {cards.map((c,i)=>(
                  <div key={i} className="client-card flex items-center gap-3 rounded-xl px-5 py-4 shrink-0"
                    style={{ background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",minWidth:210,backdropFilter:"blur(10px)" }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-black shrink-0"
                      style={{ background:"linear-gradient(135deg,rgba(0,207,255,0.15),rgba(0,153,204,0.25))",color:"#00CFFF",fontSize:18 }}>{c.init}</div>
                    <div>
                      <div className="text-white font-semibold text-sm leading-tight">{c.name}</div>
                      <div className="text-white/35 text-xs mt-0.5">{c.cat}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* row 2 — right */}
        {(()=>{
          const row2 = [
            { name: "Mahindra Holidays", cat: "Leisure",       init: "M" },
            { name: "Prestige Group",    cat: "Real Estate",   init: "P" },
            { name: "Brigade Group",     cat: "Real Estate",   init: "B" },
            { name: "Lemon Tree Hotels", cat: "Hospitality",   init: "L" },
            { name: "Sahara Group",      cat: "Conglomerate",  init: "S" },
            { name: "Tata Housing",      cat: "Real Estate",   init: "T" },
            { name: "Infosys Campus",    cat: "Corporate",     init: "I" },
            { name: "Raymond Ltd",       cat: "Corporate",     init: "R" },
          ];
          const cards = [...row2, ...row2];
          return (
            <div className="mq-row relative"
              style={{ maskImage:"linear-gradient(to right,transparent 0%,black 8%,black 92%,transparent 100%)",WebkitMaskImage:"linear-gradient(to right,transparent 0%,black 8%,black 92%,transparent 100%)" }}>
              <div className="mq-r flex gap-4" style={{ width:"max-content" }}>
                {cards.map((c,i)=>(
                  <div key={i} className="client-card flex items-center gap-3 rounded-xl px-5 py-4 shrink-0"
                    style={{ background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.08)",minWidth:210,backdropFilter:"blur(10px)" }}>
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-black shrink-0"
                      style={{ background:"linear-gradient(135deg,rgba(0,207,255,0.15),rgba(0,153,204,0.25))",color:"#00CFFF",fontSize:18 }}>{c.init}</div>
                    <div>
                      <div className="text-white font-semibold text-sm leading-tight">{c.name}</div>
                      <div className="text-white/35 text-xs mt-0.5">{c.cat}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
          className="text-center text-white/25 text-sm mt-10">
          …and 2000+ more happy clients across India
        </motion.p>
      </section>

      {/* ── TRUST BADGES ── */}
      <section className="py-16 border-y" style={{ background: "#F8FBFF", borderColor: "rgba(10,31,68,0.07)" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8">
            {[
              { icon: CheckCircle2, title: "ISO-Aligned Processes", sub: "Quality Assured" },
              { icon: Users, title: "Dedicated Project Manager", sub: "Per Every Project" },
              { icon: Award, title: "2000+ Pools Built", sub: "Since 1992" },
              { icon: Phone, title: "Free Site Visit", sub: "No Obligation" },
            ].map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "rgba(10,31,68,0.06)" }}>
                  <b.icon className="w-5 h-5 text-[#0A1F44]" />
                </div>
                <div>
                  <div className="text-[#0A1F44] font-semibold text-sm">{b.title}</div>
                  <div className="text-[#0A1F44]/45 text-xs">{b.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ CTA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#060f22" }}>
        <div className="absolute inset-0 animated-gradient opacity-70" />
        <div className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,207,255,0.12) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-1"
          style={{ background: "linear-gradient(90deg, transparent, #00CFFF, transparent)" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <span className="tag mb-6 inline-block">Start Your Project</span>
            <h2 className="text-4xl md:text-6xl text-white mb-6" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.02em" }}>
              Ready to Build Your<br />
              <span className="gradient-text glow-text">Dream Pool?</span>
            </h2>
            <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto">
              Get a free site visit and detailed estimate from India's most trusted pool contractor. No commitment required.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/quote">
                <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }} className="btn-crystal text-base px-8 py-4">
                  Book Free Site Visit <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <a href="tel:+919552526371">
                <motion.button whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} className="btn-outline text-base px-8 py-4">
                  <Phone className="w-4 h-4" /> Call Now
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

