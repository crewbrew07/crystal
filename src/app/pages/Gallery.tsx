import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";
import { X, ZoomIn, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const images = [
  { url: "https://images.unsplash.com/photo-1716801408923-c2149294dad2?w=900&q=80", category: "luxury", title: "Luxury Aerial Pool", span: "col-span-2 row-span-2" },
  { url: "https://images.unsplash.com/photo-1767555026411-76a6aaa3f3ef?w=700&q=80", category: "modern", title: "Modern Infinity Pool", span: "" },
  { url: "https://images.unsplash.com/photo-1763479142678-8e29f4edb538?w=700&q=80", category: "backyard", title: "Backyard Oasis", span: "" },
  { url: "https://images.unsplash.com/photo-1680609989998-6183fcea718b?w=700&q=80", category: "indoor", title: "Indoor Pool", span: "" },
  { url: "https://images.unsplash.com/photo-1759805583363-87fdee48b581?w=700&q=80", category: "resort", title: "Resort Style Pool", span: "col-span-2" },
  { url: "https://images.unsplash.com/photo-1655313219436-0327ee320e7c?w=700&q=80", category: "landscape", title: "Pool Landscape", span: "" },
  { url: "https://images.unsplash.com/photo-1758612853656-def5033bccb5?w=700&q=80", category: "modern", title: "Competition Pool", span: "" },
  { url: "https://images.unsplash.com/photo-1758482355865-af58a68e0c68?w=700&q=80", category: "luxury", title: "Glass Mosaic Detail", span: "" },
  { url: "https://images.unsplash.com/photo-1749224725848-a450483cd75d?w=700&q=80", category: "modern", title: "Pool Construction", span: "" },
  { url: "https://images.unsplash.com/photo-1758530273222-440d6a8b0eea?w=700&q=80", category: "resort", title: "Resort Pool Evening", span: "col-span-2" },
  { url: "https://images.unsplash.com/photo-1759805583363-87fdee48b581?w=700&q=80", category: "backyard", title: "Private Backyard", span: "" },
  { url: "https://images.unsplash.com/photo-1716801408923-c2149294dad2?w=700&q=80", category: "luxury", title: "Aerial View Pool", span: "" },
];

const filters = [
  { id: "all", label: "All Projects" },
  { id: "luxury", label: "Luxury" },
  { id: "modern", label: "Modern" },
  { id: "backyard", label: "Backyard" },
  { id: "indoor", label: "Indoor" },
  { id: "resort", label: "Resort" },
  { id: "landscape", label: "Landscape" },
];

export function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? images : images.filter(img => img.category === filter);

  return (
    <div style={{ background: "#06101f" }}>
      {/* â”€â”€ HERO â”€â”€ */}
      <section className="relative overflow-hidden" style={{ height: "70vh", minHeight: 500, background: "#060f22" }}>
        <div className="absolute inset-0">
          <ImageWithFallback src="https://images.unsplash.com/photo-1716801408923-c2149294dad2?w=1600&q=80" alt="Gallery" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(6,15,34,0.3) 0%, rgba(6,15,34,0.7) 60%, rgba(6,15,34,0.97) 100%)" }} />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
          <motion.span initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="tag mb-5 inline-block">Our Portfolio</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl text-white mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}>
            Our <span className="gradient-text">Gallery</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="text-white/60 text-lg max-w-xl">2000+ pools built across India â€” each one a masterpiece of form and function.</motion.p>
        </div>
      </section>

      {/* â”€â”€ FILTER TABS â”€â”€ */}
      <section className="py-12 sticky top-[72px] z-30" style={{ background: "rgba(6,15,34,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(0,207,255,0.1)" }}>
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap gap-2 justify-center">
            {filters.map((f) => (
              <motion.button
                key={f.id}
                onClick={() => setFilter(f.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
                style={{
                  background: filter === f.id ? "linear-gradient(135deg, #00CFFF, #0099CC)" : "rgba(0,207,255,0.06)",
                  color: filter === f.id ? "#fff" : "rgba(255,255,255,0.55)",
                  border: `1px solid ${filter === f.id ? "transparent" : "rgba(0,207,255,0.15)"}`,
                }}
              >
                {f.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* â”€â”€ MASONRY GRID â”€â”€ */}
      <section className="py-12 pb-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[220px]">
            <AnimatePresence mode="popLayout">
              {filtered.map((img, i) => (
                <motion.div
                  key={img.url + img.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  onClick={() => setSelected(img.url)}
                  className={`group relative rounded-2xl overflow-hidden cursor-pointer ${img.span || ""}`}
                  style={{ border: "1px solid rgba(0,207,255,0.08)" }}
                >
                  <ImageWithFallback src={img.url} alt={img.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0"
                    style={{ background: "linear-gradient(to top, rgba(6,15,34,0.9) 0%, transparent 100%)" }}>
                    <div className="text-[#00CFFF] text-xs font-semibold tracking-widest uppercase mb-0.5">{img.category}</div>
                    <div className="text-white text-sm font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>{img.title}</div>
                  </div>
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300"
                    style={{ background: "rgba(0,207,255,0.2)", border: "1px solid rgba(0,207,255,0.4)" }}>
                    <ZoomIn className="w-4 h-4 text-[#00CFFF]" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/quote">
              <motion.button whileHover={{ scale: 1.04, y: -2 }} className="btn-crystal gap-2">
                Build Your Dream Pool <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* â”€â”€ LIGHTBOX â”€â”€ */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6"
            style={{ background: "rgba(0,0,0,0.93)", backdropFilter: "blur(20px)" }}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center z-10"
              style={{ background: "rgba(0,207,255,0.15)", border: "1px solid rgba(0,207,255,0.3)" }}
            >
              <X className="w-5 h-5 text-white" />
            </motion.button>
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.3 }}
              onClick={e => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl"
              style={{ border: "1px solid rgba(0,207,255,0.2)" }}
            >
              <img src={selected} alt="Pool" className="w-full h-full object-cover max-h-[85vh]" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

