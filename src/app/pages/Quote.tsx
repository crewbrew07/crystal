import { motion } from "motion/react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useState } from "react";

export function Quote() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    poolType: "",
    poolSize: "",
    budget: "",
    timeline: "",
    features: [] as string[],
    additionalInfo: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your request! We'll prepare your quote and contact you within 24 hours.");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      poolType: "",
      poolSize: "",
      budget: "",
      timeline: "",
      features: [],
      additionalInfo: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFeatureToggle = (feature: string) => {
    setFormData({
      ...formData,
      features: formData.features.includes(feature)
        ? formData.features.filter(f => f !== feature)
        : [...formData.features, feature],
    });
  };

  const features = [
    "Heating System",
    "LED Lighting",
    "Waterfall",
    "Spa/Hot Tub",
    "Infinity Edge",
    "Beach Entry",
    "Slide",
    "Diving Board",
    "Deck Jets",
    "Fire Features",
  ];

  const inputClass = "w-full px-4 py-3.5 rounded-xl text-white text-sm placeholder-white/30 outline-none transition-all";
  const inputStyle: React.CSSProperties = { background: "rgba(0,207,255,0.05)", border: "1px solid rgba(0,207,255,0.2)" };
  const labelClass = "block text-white/50 text-xs font-semibold tracking-wider uppercase mb-2";

  return (
    <div style={{ background: "#06101f" }}>
      {/* Hero */}
      <section className="py-32 text-center" style={{ background: "#030c1d", borderBottom: "1px solid rgba(0,207,255,0.08)" }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.span initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="tag mb-5 inline-block">Free Consultation</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-6xl text-white mb-5" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, letterSpacing: "-0.02em" }}>
            Get Your <span className="gradient-text">Free Quote</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="text-white/55 text-lg">Tell us about your dream pool â€” we'll deliver a detailed estimate within 24 hours.</motion.p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="rounded-3xl p-8 md:p-12" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(0,207,255,0.15)" }}>

            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Personal */}
              <div>
                <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5 flex items-center gap-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  <CheckCircle2 className="w-4 h-4 text-[#00CFFF]" /> Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div><label className={labelClass}>First Name *</label><input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="Rajesh" /></div>
                  <div><label className={labelClass}>Last Name *</label><input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="Mehta" /></div>
                  <div><label className={labelClass}>Email</label><input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="you@email.com" /></div>
                  <div><label className={labelClass}>Phone *</label><input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="+91 98765 43210" /></div>
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5 flex items-center gap-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  <CheckCircle2 className="w-4 h-4 text-[#00CFFF]" /> Project Location
                </h3>
                <div className="space-y-4">
                  <div><label className={labelClass}>Address *</label><input type="text" name="address" required value={formData.address} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="Street address" /></div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div><label className={labelClass}>City *</label><input type="text" name="city" required value={formData.city} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="Pune" /></div>
                    <div><label className={labelClass}>State *</label><input type="text" name="state" required value={formData.state} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="Maharashtra" /></div>
                    <div><label className={labelClass}>PIN Code</label><input type="text" name="zip" value={formData.zip} onChange={handleChange} className={inputClass} style={inputStyle} placeholder="411041" /></div>
                  </div>
                </div>
              </div>

              {/* Pool Details */}
              <div>
                <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5 flex items-center gap-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  <CheckCircle2 className="w-4 h-4 text-[#00CFFF]" /> Pool Details
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Pool Type *</label>
                    <select name="poolType" required value={formData.poolType} onChange={handleChange} className={inputClass} style={{ ...inputStyle, color: formData.poolType ? "white" : "rgba(255,255,255,0.3)" }}>
                      <option value="">Select pool type...</option>
                      <option value="private">Private Swimming Pool</option>
                      <option value="commercial">Commercial Pool</option>
                      <option value="infinity">Infinity / Vanishing Edge</option>
                      <option value="overflow">Overflow Pool</option>
                      <option value="frp">FRP / Fiberglass Pool</option>
                      <option value="competition">Competition Pool</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Approximate Size</label>
                    <select name="poolSize" value={formData.poolSize} onChange={handleChange} className={inputClass} style={{ ...inputStyle, color: formData.poolSize ? "white" : "rgba(255,255,255,0.3)" }}>
                      <option value="">Select size...</option>
                      <option value="small">Small (up to 20Ã—10 ft)</option>
                      <option value="medium">Medium (30Ã—15 ft)</option>
                      <option value="large">Large (40Ã—20 ft)</option>
                      <option value="xlarge">Extra Large (50Ã—25 ft+)</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Approx. Budget</label>
                    <select name="budget" value={formData.budget} onChange={handleChange} className={inputClass} style={{ ...inputStyle, color: formData.budget ? "white" : "rgba(255,255,255,0.3)" }}>
                      <option value="">Select range...</option>
                      <option value="5-15L">â‚¹5 â€“ 15 Lakhs</option>
                      <option value="15-30L">â‚¹15 â€“ 30 Lakhs</option>
                      <option value="30-60L">â‚¹30 â€“ 60 Lakhs</option>
                      <option value="60L+">â‚¹60 Lakhs+</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Desired Timeline</label>
                    <select name="timeline" value={formData.timeline} onChange={handleChange} className={inputClass} style={{ ...inputStyle, color: formData.timeline ? "white" : "rgba(255,255,255,0.3)" }}>
                      <option value="">Select timeline...</option>
                      <option value="asap">As soon as possible</option>
                      <option value="1-3months">1â€“3 months</option>
                      <option value="3-6months">3â€“6 months</option>
                      <option value="6-12months">6â€“12 months</option>
                      <option value="planning">Just exploring</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5 flex items-center gap-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  <CheckCircle2 className="w-4 h-4 text-[#00CFFF]" /> Desired Features
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {features.map((feature) => (
                    <label key={feature} className="flex items-center gap-2.5 px-4 py-3 rounded-xl cursor-pointer transition-all"
                      style={{ background: formData.features.includes(feature) ? "rgba(0,207,255,0.12)" : "rgba(255,255,255,0.02)", border: `1px solid ${formData.features.includes(feature) ? "rgba(0,207,255,0.4)" : "rgba(0,207,255,0.1)"}` }}>
                      <input type="checkbox" checked={formData.features.includes(feature)} onChange={() => handleFeatureToggle(feature)} className="sr-only" />
                      <div className={`w-4 h-4 rounded flex-shrink-0 flex items-center justify-center border ${formData.features.includes(feature) ? "border-[#00CFFF] bg-[#00CFFF]" : "border-white/20"}`}>
                        {formData.features.includes(feature) && <span className="text-white text-[10px] font-bold">âœ“</span>}
                      </div>
                      <span className="text-white/70 text-sm">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className={labelClass}>Additional Information</label>
                <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleChange} rows={5}
                  className={inputClass} style={inputStyle} placeholder="Tell us about your space, vision, any specific requirements..." />
              </div>

              <motion.button type="submit" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="btn-crystal w-full justify-center text-base py-4">
                Request Free Site Visit & Quote <ArrowRight className="w-5 h-5" />
              </motion.button>
              <p className="text-center text-white/30 text-xs">By submitting, you agree to be contacted by Crystal Pools. Zero spam, zero obligation.</p>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
