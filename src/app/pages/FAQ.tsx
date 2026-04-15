import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, Phone, MessageCircle } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does pool construction take?",
      answer: "A typical residential pool takes 60â€“120 days from contract signing to handover. Commercial pools generally take 90â€“180 days depending on size and complexity. Competition and recreational pools can take 180â€“365 days. FRP (fiberglass) pools are the fastest â€” installation is completed in just 7â€“14 days.",
    },
    {
      question: "Do you offer free site visits and cost estimates?",
      answer: "Yes â€” absolutely. Crystal Pools provides free site visits and detailed cost estimates with zero obligation. Our team surveys the property, understands your vision, and delivers a transparent itemised quote covering all materials, labour, permits, and features.",
    },
    {
      question: "What types of swimming pools does Crystal Pools build?",
      answer: "We build all categories of pools: Private Swimming Pools, Commercial Pools (hotels, resorts, clubs), Recreational Pools, FINA-standard Competition Pools, FRP (Fiberglass Reinforced Plastic) Pools, Vanishing Edge (Infinity) Pools, and Overflow Pools. We are a complete one-stop solution.",
    },
    {
      question: "What is an FRP pool and what are its advantages?",
      answer: "FRP stands for Fiberglass Reinforced Plastic. These pools are factory-manufactured for consistent quality and installed on-site in just 7â€“14 days. They feature a smooth, non-porous gel-coat finish that is algae resistant and requires minimal maintenance. FRP pools have a lifespan of 25+ years with basic care and are ideal for homeowners wanting a premium pool with low long-term upkeep.",
    },
    {
      question: "What is a vanishing edge or infinity pool?",
      answer: "A vanishing edge (infinity) pool creates the visual illusion that the water extends to the horizon by allowing water to overflow over one or more edges into a concealed catch basin below. The water is recirculated back into the main pool. These pools are ideal for elevated sites â€” hillside properties, seaside villas, and luxury resorts â€” and require precision structural engineering.",
    },
    {
      question: "How often should pool water be filtered?",
      answer: "Pool water should be turned over 2â€“3 times daily for optimal water quality. Crystal Pools supplies and installs complete filtration systems including sand filters, UV disinfection, chemical dosing pumps, and automated pool controls to ensure your water stays crystal clear every day.",
    },
    {
      question: "Can water features or waterfalls be added to an existing pool?",
      answer: "Yes. Water features including natural rock waterfalls, sheer descent falls, laminor deck jets, and illuminated fountains can be retrofitted to most existing pools. All our fountain systems use fully recirculating water â€” there is no waste, only minor evaporation replenishment.",
    },
    {
      question: "Do you supply glass mosaic tiles for existing pools?",
      answer: "Yes â€” Crystal Pools manufactures and supplies glass mosaic tiles for both new construction projects and renovation work. We stock the widest range of glass mosaic pool tiles in India, including custom patterns and mixed palettes. Tiles are available at all 9 branch offices across India.",
    },
    {
      question: "Which states and cities does Crystal Pools serve?",
      answer: "Crystal Pools currently operates in 6+ states with 9 branch offices: Pune (HQ), Mumbai, Nashik, Alibag, Kolhapur, Goa, and Udaipur (Rajasthan). We also serve Calangute (Goa) and surrounding regions via our network of associates and partners.",
    },
    {
      question: "What happens after the pool is handed over?",
      answer: "Crystal Pools provides thorough post-handover support. This includes complete testing, water balancing, owner-operator training on all equipment and systems, annual care and maintenance plans, and a 24/7 emergency support line. We believe the close of a sale is the beginning of a long-lasting relationship.",
    },
    {
      question: "What are the three steps in Crystal Pools' construction process?",
      answer: "Step 1 â€” Consultation & Design: Free site survey, custom 3D pool design, client approval, and permit assistance. Step 2 â€” Construction & Build: RCC/Shotcrete structure, plumbing and filtration install, premium glass mosaic tiling, quality inspections. Step 3 â€” Handover & Maintenance: Full testing, water balancing, owner training, and ongoing maintenance plans.",
    },
    {
      question: "How can I contact Crystal Pools?",
      answer: "You can reach us at: Phone/WhatsApp: +91 95525 26371 | Landline: (020) 24690602 | Email: crystal@crystalpools.in | Office: Sr. No. 10/1/1, Karve Nagar, Dhayari, Pune â€“ 411 041. Office hours: Monâ€“Fri 10amâ€“6pm, Saturday 10amâ€“3pm. We guarantee a reply within 24 hours.",
    },
  ];

  return (
    <div style={{ background: "#06101f" }}>
      {/* â”€â”€ HERO â”€â”€ */}
      <section className="py-32 text-center" style={{ background: "#030c1d", borderBottom: "1px solid rgba(0,207,255,0.08)" }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.span initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="tag mb-5 inline-block">Help Center</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-6xl text-white mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.02em" }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="text-white/55 text-lg">Everything you need to know about Crystal Pools and our services.</motion.p>
        </div>
      </section>

      {/* â”€â”€ FAQS â”€â”€ */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(0,207,255,0.12)", background: "rgba(255,255,255,0.02)" }}>
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left gap-4">
                  <h3 className="text-white font-semibold text-base pr-4" style={{ fontFamily: "'Syne', sans-serif" }}>{faq.question}</h3>
                  <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
                    <ChevronDown className="w-5 h-5 text-[#00CFFF]" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                      className="overflow-hidden">
                      <div className="px-6 pb-6 text-white/55 text-sm leading-relaxed" style={{ borderTop: "1px solid rgba(0,207,255,0.07)" }}>
                        <div className="pt-4">{faq.answer}</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-14 p-8 rounded-3xl text-center" style={{ background: "rgba(0,207,255,0.06)", border: "1px solid rgba(0,207,255,0.2)" }}>
            <h2 className="text-2xl text-white font-bold mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>Still Have Questions?</h2>
            <p className="text-white/50 text-sm mb-7">Our team is happy to help. Call, WhatsApp, or email for personalised assistance.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:+919552526371">
                <motion.button whileHover={{ scale: 1.04, y: -2 }} className="btn-crystal">
                  <Phone className="w-4 h-4" /> Call Us
                </motion.button>
              </a>
              <a href="https://wa.me/919552526371" target="_blank" rel="noopener noreferrer">
                <motion.button whileHover={{ scale: 1.04, y: -2 }} className="btn-outline">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

