import { motion, useScroll, useTransform, useInView } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Award, Target, Heart, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useRef } from "react";

/* Each milestone animates individually as it scrolls into view */
function MilestoneItem({ m, i, total }: { m: typeof milestones[number]; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });
  const isEven = i % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-center gap-8 ${isEven ? "md:flex-row" : "md:flex-row-reverse"} flex-row ml-16 md:ml-0`}
    >
      {/* Central dot — pops in after card */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
        transition={{ delay: 0.25, type: "spring", stiffness: 400, damping: 20 }}
        className="absolute left-[-40px] md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full border-2 flex items-center justify-center"
        style={{ background: "#0B1215", borderColor: "#1DA8C6", zIndex: 1 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 500 }}
          className="w-3 h-3 rounded-full"
          style={{ background: "#1DA8C6" }}
        />
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -60 : 60, y: 24 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`md:w-1/2 ${isEven ? "md:text-right md:pr-12" : "md:pl-12"}`}
      >
        {/* Year badge floats in first */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className={`text-[11px] font-black tracking-[0.2em] uppercase mb-2 ${isEven ? "md:text-right" : "md:text-left"}`}
          style={{ color: "#1DA8C6" }}
        >
          {m.year}
        </motion.div>

        <div
          className="rounded-2xl p-6"
          style={{
            background: "rgba(29,168,198,0.06)",
            border: "1px solid rgba(29,168,198,0.16)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="text-white text-lg font-bold mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
            {m.title}
          </div>
          <div className="text-white/55 text-sm leading-relaxed">{m.desc}</div>
        </div>

        {/* Connector tick — only for non-last items */}
        {i < total - 1 && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.4 }}
            className={`hidden md:block h-px w-12 mt-auto ${isEven ? "ml-auto" : ""}`}
            style={{
              background: "linear-gradient(90deg, rgba(29,168,198,0.5), transparent)",
              transformOrigin: isEven ? "right" : "left",
              marginTop: 8,
            }}
          />
        )}
      </motion.div>

      <div className="hidden md:block md:w-1/2" />
    </div>
  );
}

/* Animated vertical line that draws as you scroll through the section */
function TimelineLine() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 20%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px overflow-visible" style={{ zIndex: 0 }}>
      {/* Static faint track */}
      <div className="absolute inset-0" style={{ background: "rgba(29,168,198,0.10)" }} />
      {/* Animated fill */}
      <motion.div
        style={{ scaleY, transformOrigin: "top", height: "100%", width: "100%" }}
        className="absolute inset-0"
        initial={{ scaleY: 0 }}
      >
        <div style={{ height: "100%", background: "linear-gradient(to bottom, transparent, rgba(29,168,198,0.50), transparent)" }} />
      </motion.div>
    </div>
  );
}

const values = [
  { icon: Award, title: "Integrity", desc: "Always upholding the best ethical practices in every aspect of our business." },
  { icon: Target, title: "Commitment", desc: "Delivering projects on time, every time â€” no exceptions, no compromises." },
  { icon: TrendingUp, title: "Efficiency", desc: "Smart work with optimal utilization of resources at every project stage." },
  { icon: Heart, title: "Excellence", desc: "Striving for best-in-class quality in design, materials, and execution." },
];

const team = [
  { name: "Nilesh Shukla", role: "Founder & Director", bio: "Civil engineer with 25+ years of domain expertise. The visionary who built Crystal Pools from a single-city operation into India's #1 pool contractor.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&q=80" },
  { name: "Deepali N. Shukla", role: "Director â€” Accounts & Finance", bio: "Brings financial acumen and operational excellence that has placed Crystal Pools on a strong, sustainable footing since day one.", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80" },
  { name: "Sarthak N. Shukla", role: "Business Development", bio: "Second-generation entrepreneur driving innovation and expanding Crystal Pools across new markets, bringing fresh energy to a legacy brand.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80" },
];

const milestones = [
  { year: "1992", title: "Founded in Pune", desc: "Nilesh Shukla establishes Crystal Swimming Pools in Pune, Maharashtra." },
  { year: "2000", title: "500 Pools Milestone", desc: "Reached 500 successful pool constructions across Maharashtra." },
  { year: "2010", title: "National Expansion", desc: "Opened branch offices in Mumbai, Nashik, Goa, and more cities." },
  { year: "2018", title: "1000+ Projects", desc: "Surpassed 1000 swimming pool projects across residential and commercial sectors." },
  { year: "2024", title: "2000+ Pools & 9 Branches", desc: "Over 2000 pools built, 9 branch offices, 100+ team professionals across India." },
];

export function About() {
  return (
    <div>
      {/* â”€â”€ HERO â”€â”€ */}
      <section className="relative overflow-hidden" style={{ height: "70vh", minHeight: 500, background: "#060f22" }}>
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1763479142678-8e29f4edb538?w=1600&q=80"
            alt="About Crystal Pools"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(6,15,34,0.3) 0%, rgba(6,15,34,0.7) 60%, rgba(6,15,34,0.95) 100%)" }} />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.span initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="tag mb-5 inline-block">Est. 1992</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl text-white mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}>
            About <span className="gradient-text">Crystal Pools</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="text-white/60 text-lg max-w-xl">
            India's #1 Swimming Pool Contractor â€” crafting aquatic masterpieces for over three decades.
          </motion.p>
        </div>
      </section>

      {/* â”€â”€ OUR STORY â”€â”€ */}
      <section className="py-28" style={{ background: "#F8FBFF" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <span className="tag mb-5 inline-block" style={{ color: "#0A1F44", background: "rgba(10,31,68,0.06)", border: "1px solid rgba(10,31,68,0.15)" }}>Our Story</span>
              <h2 className="text-4xl md:text-5xl text-[#0A1F44] mb-7" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800 }}>
                30+ Years of <br /><span style={{ color: "#00CFFF" }}>Aquatic Excellence</span>
              </h2>
              <div className="space-y-4 text-[#0A1F44]/65 text-[15px] leading-relaxed">
                <p>Crystal Pools was founded in 1992 by Nilesh Shukla in Pune, Maharashtra â€” with a simple but powerful mission: to deliver world-class swimming pools from concept to completion.</p>
                <p>Nilesh, a proficient Civil Engineer with 25+ years of domain expertise, combined structural precision with an eye for detail to build pools that perform as brilliantly as they look.</p>
                <p>Today, with 2000+ pools built, 9 branch offices across India, and a second-generation entrepreneur driving innovation, Crystal Pools continues to raise the bar for aquatic excellence.</p>
              </div>
              <div className="mt-8">
                <Link to="/quote">
                  <motion.button whileHover={{ scale: 1.04, y: -2 }} className="btn-crystal">
                    Start Your Project <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ height: 480 }}>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1680609989998-6183fcea718b?w=900&q=80"
                alt="Crystal Pools â€” Our Work"
                className="w-full h-full object-cover"
              />
              {/* Floating stat card */}
              <div className="absolute bottom-6 left-6 glass rounded-2xl p-4 border border-white/30">
                <div className="text-3xl font-black text-white gradient-text" style={{ fontFamily: "'Syne', sans-serif" }}>2000+</div>
                <div className="text-white/70 text-sm">Pools Delivered</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* â”€â”€ TIMELINE â”€â”€ */}
      <section className="py-28" style={{ background: "#06101f" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="tag mb-4 inline-block">Our Journey</span>
            <h2 className="text-4xl md:text-5xl text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
              Three Decades of <span className="gradient-text">Growth</span>
            </h2>
          </motion.div>

          <div className="relative">
            <TimelineLine />
            <div className="space-y-14">
              {milestones.map((m, i) => (
                <MilestoneItem key={i} m={m} i={i} total={milestones.length} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ VALUES â”€â”€ */}
      <section className="py-28" style={{ background: "#F8FBFF" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="tag mb-4 inline-block" style={{ color: "#0A1F44", background: "rgba(10,31,68,0.06)", border: "1px solid rgba(10,31,68,0.15)" }}>Our Values</span>
            <h2 className="text-4xl md:text-5xl text-[#0A1F44]" style={{ fontFamily: "'Syne', sans-serif" }}>
              Principles We Live By
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }} whileHover={{ y: -8 }}
                className="rounded-2xl p-8 text-center" style={{ background: "white", boxShadow: "0 4px 30px rgba(10,31,68,0.08)", border: "1px solid rgba(10,31,68,0.06)" }}>
                <div className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center"
                  style={{ background: "rgba(0,207,255,0.1)", border: "1px solid rgba(0,207,255,0.2)" }}>
                  <v.icon className="w-6 h-6 text-[#0099CC]" />
                </div>
                <h3 className="text-lg font-bold text-[#0A1F44] mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>{v.title}</h3>
                <p className="text-[#0A1F44]/55 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ TEAM â”€â”€ */}
      <section className="py-28" style={{ background: "#030c1d" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <span className="tag mb-4 inline-block">The Team</span>
            <h2 className="text-4xl md:text-5xl text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
              The People Behind <span className="gradient-text">Every Pool</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.15 }} whileHover={{ y: -8 }}
                className="glass-dark rounded-3xl overflow-hidden" style={{ border: "1px solid rgba(0,207,255,0.12)" }}>
                <div className="relative h-72 overflow-hidden">
                  <ImageWithFallback src={member.img} alt={member.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(3,12,29,0.9) 0%, transparent 50%)" }} />
                </div>
                <div className="p-7">
                  <h3 className="text-xl text-white font-bold mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>{member.name}</h3>
                  <div className="text-[#00CFFF] text-sm font-semibold mb-3">{member.role}</div>
                  <p className="text-white/50 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ MISSION â”€â”€ */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#060f22" }}>
        <div className="absolute inset-0 animated-gradient opacity-70" />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(0,207,255,0.1) 0%, transparent 70%)" }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="tag mb-6 inline-block">Our Mission</span>
            <blockquote className="text-2xl md:text-3xl text-white leading-relaxed mb-8" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600 }}>
              "To deliver world-class swimming pool solutions from concept to completion, ensuring the highest standards of quality, safety, and innovation â€” while building <span className="gradient-text">lasting relationships</span> with every client we serve."
            </blockquote>
            <Link to="/contact">
              <motion.button whileHover={{ scale: 1.04, y: -2 }} className="btn-crystal">
                Get in Touch <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

