import { Link, useLocation } from "react-router";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import { Waves, Menu, X, Phone, ChevronDown, Hammer, Droplets, PaintBucket, Box, Wrench, Sparkles } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { ThemeToggle } from "./ThemeToggle";

const serviceItems = [
  { icon: Hammer,      label: "Turnkey Pool Projects",         sub: "Concept to completion",         href: "/services#turnkey" },
  { icon: Sparkles,    label: "Filtration & Accessories",      sub: "Crystal clear water daily",      href: "/services#filtration" },
  { icon: Droplets,    label: "Waterfall & Fountain",          sub: "Elegant water features",         href: "/services#waterfall" },
  { icon: PaintBucket, label: "Glass Mosaic Tiles",            sub: "India's widest tile range",      href: "/services#tiles" },
  { icon: Box,         label: "Products & Equipment",          sub: "Import-grade accessories",       href: "/services#products" },
  { icon: Wrench,      label: "Renovation & Maintenance",      sub: "Restore & modernise",            href: "/services#renovation" },
];

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { theme } = useTheme();
  const isDay = theme === "day";
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 30);
  });

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const openServices  = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setServicesOpen(true); };
  const closeServices = () => { closeTimer.current = setTimeout(() => setServicesOpen(false), 120); };

  const navItems = [
    { path: "/",         label: "Home" },
    { path: "/about",    label: "About" },
    { path: "/services", label: "Services", hasDropdown: true },
    { path: "/gallery",  label: "Gallery" },
    { path: "/projects", label: "Projects" },
    { path: "/faq",      label: "FAQ" },
    { path: "/contact",  label: "Contact" },
  ];

  /* Theme tokens */
  const navBg = isDay
    ? scrolled ? "rgba(253,250,245,0.97)" : "rgba(253,250,245,0.85)"
    : scrolled ? "rgba(11,18,21,0.92)"    : "rgba(11,18,21,0.70)";
  const navBorder = isDay
    ? scrolled ? "1px solid rgba(196,98,26,0.32)" : "1px solid rgba(196,98,26,0.16)"
    : scrolled ? "1px solid rgba(29,168,198,0.22)" : "1px solid rgba(232,238,242,0.10)";
  const navShadow = isDay
    ? scrolled ? "0 8px 32px rgba(30,26,20,0.10), 0 2px 6px rgba(196,98,26,0.08)" : "0 4px 18px rgba(30,26,20,0.06)"
    : scrolled ? "0 8px 40px rgba(0,0,0,0.50), 0 0 0 1px rgba(29,168,198,0.06)"   : "0 4px 24px rgba(0,0,0,0.30)";

  const activeColor  = isDay ? "#2B7A52" : "#1DA8C6";
  const textMuted    = isDay ? "rgba(30,26,20,0.58)"  : "rgba(232,238,242,0.60)";
  const textFull     = isDay ? "#1E1A14"               : "#E8EEF2";
  const logoColor    = isDay ? "#1E1A14"               : "#E8EEF2";
  const phoneColor   = isDay ? "#C4621A"               : "#1DA8C6";
  const pillBg       = isDay ? "rgba(43,122,82,0.10)"  : "rgba(29,168,198,0.11)";
  const pillBorder   = isDay ? "1px solid rgba(43,122,82,0.24)" : "1px solid rgba(29,168,198,0.24)";

  const dropBg     = isDay ? "rgba(253,250,245,0.98)" : "rgba(13,20,24,0.97)";
  const dropBorder = isDay ? "rgba(196,98,26,0.20)"   : "rgba(29,168,198,0.18)";
  const dropHover  = isDay ? "rgba(43,122,82,0.06)"   : "rgba(29,168,198,0.08)";
  const iconColor  = isDay ? "#C4621A"                 : "#1DA8C6";

  return (
    <>
      {/* FLOATING PILL NAV */}
      <div className="fixed top-4 left-0 right-0 z-[1000] flex justify-center px-4">
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 28, delay: 0.1 }}
          style={{
            background: navBg,
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: navBorder,
            boxShadow: navShadow,
            transition: "background 0.4s, border 0.4s, box-shadow 0.4s",
          }}
          className="w-full max-w-5xl rounded-full px-4 py-2.5 flex items-center justify-between"
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <motion.div whileHover={{ scale: 1.08 }}>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: isDay ? "linear-gradient(135deg, #2B7A52, #C4621A)" : "linear-gradient(135deg, #1DA8C6, #0F7A92)",
                  boxShadow: isDay ? "0 0 14px rgba(43,122,82,0.40)" : "0 0 14px rgba(29,168,198,0.40)",
                }}
              >
                <Waves className="w-4 h-4 text-white" />
              </div>
            </motion.div>
            <div className="leading-tight">
              <div
                className="text-[14px] font-bold tracking-tight"
                style={{ fontFamily: "'Syne', sans-serif", color: logoColor, transition: "color 0.3s" }}
              >
                Crystal <span className="gradient-text">Pools</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) =>
              item.hasDropdown ? (
                /*  Services with hover dropdown  */
                <div
                  key={item.path}
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={openServices}
                  onMouseLeave={closeServices}
                >
                  <Link
                    to={item.path}
                    className="relative flex items-center gap-1 px-3.5 py-1.5 rounded-full group"
                  >
                    {location.pathname === item.path && (
                      <motion.div
                        layoutId="navPill"
                        className="absolute inset-0 rounded-full"
                        style={{ background: pillBg, border: pillBorder }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span
                      className="relative z-10 text-[13px] font-medium transition-colors duration-200"
                      style={{ color: location.pathname === item.path ? activeColor : textMuted }}
                      onMouseEnter={(e) => { if (location.pathname !== item.path) (e.target as HTMLElement).style.color = textFull; }}
                      onMouseLeave={(e) => { if (location.pathname !== item.path) (e.target as HTMLElement).style.color = textMuted; }}
                    >
                      {item.label}
                    </span>
                    <motion.span
                      className="relative z-10"
                      animate={{ rotate: servicesOpen ? 180 : 0 }}
                      transition={{ duration: 0.22 }}
                    >
                      <ChevronDown className="w-3 h-3" style={{ color: servicesOpen ? activeColor : textMuted }} />
                    </motion.span>
                  </Link>

                  {/* Dropdown panel */}
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        onMouseEnter={openServices}
                        onMouseLeave={closeServices}
                        style={{
                          position: "absolute",
                          top: "calc(100% + 12px)",
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: 480,
                          background: dropBg,
                          backdropFilter: "blur(28px)",
                          WebkitBackdropFilter: "blur(28px)",
                          border: `1px solid ${dropBorder}`,
                          borderRadius: 20,
                          boxShadow: isDay
                            ? "0 24px 60px rgba(30,26,20,0.14), 0 4px 12px rgba(196,98,26,0.08)"
                            : "0 24px 60px rgba(0,0,0,0.55), 0 4px 12px rgba(29,168,198,0.06)",
                          padding: "12px",
                          zIndex: 100,
                        }}
                      >
                        {/* Arrow */}
                        <div style={{
                          position: "absolute",
                          top: -7,
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: 14,
                          height: 7,
                          overflow: "hidden",
                        }}>
                          <div style={{
                            width: 12,
                            height: 12,
                            background: dropBg,
                            border: `1px solid ${dropBorder}`,
                            transform: "rotate(45deg)",
                            margin: "0 auto",
                            marginTop: 4,
                          }} />
                        </div>

                        {/* Header row */}
                        <div className="flex items-center justify-between px-3 pb-2 mb-1"
                          style={{ borderBottom: `1px solid ${dropBorder}` }}>
                          <span className="text-[11px] font-semibold tracking-widest uppercase"
                            style={{ color: iconColor, opacity: 0.8 }}>Our Services</span>
                          <Link
                            to="/services"
                            onClick={() => setServicesOpen(false)}
                            className="text-[11px] font-semibold transition-colors"
                            style={{ color: activeColor }}
                          >
                            View All 
                          </Link>
                        </div>

                        {/* 2-col grid */}
                        <div className="grid grid-cols-2 gap-1">
                          {serviceItems.map((svc) => (
                            <Link
                              key={svc.href}
                              to={svc.href}
                              onClick={() => setServicesOpen(false)}
                              className="flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors group/svc"
                              style={{ textDecoration: "none" }}
                              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = dropHover; }}
                              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                            >
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                                style={{
                                  background: isDay ? "rgba(196,98,26,0.10)" : "rgba(29,168,198,0.10)",
                                  border: isDay ? "1px solid rgba(196,98,26,0.18)" : "1px solid rgba(29,168,198,0.18)",
                                }}
                              >
                                <svc.icon className="w-4 h-4" style={{ color: iconColor }} />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[12.5px] font-semibold leading-snug" style={{ color: textFull }}>{svc.label}</div>
                                <div className="text-[11px] leading-snug mt-0.5" style={{ color: textMuted }}>{svc.sub}</div>
                              </div>
                            </Link>
                          ))}
                        </div>

                        {/* Footer CTA */}
                        <div className="mt-2 pt-2 px-2" style={{ borderTop: `1px solid ${dropBorder}` }}>
                          <Link
                            to="/quote"
                            onClick={() => setServicesOpen(false)}
                            className="flex items-center justify-center gap-2 py-2 rounded-xl text-[12px] font-semibold transition-all"
                            style={{
                              background: isDay
                                ? "linear-gradient(135deg, rgba(43,122,82,0.12), rgba(196,98,26,0.08))"
                                : "linear-gradient(135deg, rgba(29,168,198,0.12), rgba(15,122,146,0.08))",
                              color: activeColor,
                              border: `1px solid ${isDay ? "rgba(43,122,82,0.20)" : "rgba(29,168,198,0.20)"}`,
                              textDecoration: "none",
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.8"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
                          >
                            Get a Free Site Visit & Estimate
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                /*  Regular nav item  */
                <Link key={item.path} to={item.path} className="relative px-3.5 py-1.5 rounded-full group">
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="navPill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: pillBg, border: pillBorder }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span
                    className="relative z-10 text-[13px] font-medium transition-colors duration-200"
                    style={{ color: location.pathname === item.path ? activeColor : textMuted }}
                    onMouseEnter={(e) => { if (location.pathname !== item.path) (e.target as HTMLElement).style.color = textFull; }}
                    onMouseLeave={(e) => { if (location.pathname !== item.path) (e.target as HTMLElement).style.color = textMuted; }}
                  >
                    {item.label}
                  </span>
                </Link>
              )
            )}
          </nav>

          {/* Right — desktop */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <a href="tel:+919552526371" className="flex items-center gap-1.5 text-xs transition-colors px-2" style={{ color: textMuted }}>
              <Phone className="w-3.5 h-3.5" style={{ color: phoneColor }} />
              <span className="hidden xl:block">+91 95525 26371</span>
            </a>
            <Link to="/quote">
              <motion.button
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
                className="btn-crystal text-xs px-4 py-2"
                style={{ borderRadius: "100px" }}
              >
                Free Site Visit
              </motion.button>
            </Link>
          </div>

          {/* Mobile — toggle + hamburger */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 flex items-center justify-center rounded-full border transition-colors"
              style={{ color: textFull, borderColor: isDay ? "rgba(30,26,20,0.20)" : "rgba(232,238,242,0.20)" }}
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                    <X className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                    <Menu className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.header>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed top-[72px] left-4 right-4 z-[999] rounded-3xl overflow-hidden lg:hidden"
            style={{
              background: isDay ? "rgba(253,250,245,0.97)" : "rgba(11,18,21,0.96)",
              backdropFilter: "blur(24px)",
              border: isDay ? "1px solid rgba(196,98,26,0.22)" : "1px solid rgba(29,168,198,0.18)",
              boxShadow: isDay ? "0 20px 50px rgba(30,26,20,0.12)" : "0 20px 60px rgba(0,0,0,0.55)",
            }}
          >
            <div className="p-4 space-y-1">
              {navItems.map((item, i) =>
                item.hasDropdown ? (
                  <motion.div
                    key={item.path}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    {/* Services row with chevron */}
                    <button
                      onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                      className="w-full flex items-center justify-between py-2.5 px-4 rounded-2xl text-sm font-medium transition-colors"
                      style={{
                        background: location.pathname === item.path ? pillBg : "transparent",
                        color: location.pathname === item.path ? activeColor : textMuted,
                      }}
                    >
                      <Link to={item.path} onClick={() => setMobileMenuOpen(false)} style={{ color: "inherit" }}>
                        {item.label}
                      </Link>
                      <motion.span animate={{ rotate: mobileServicesOpen ? 180 : 0 }} transition={{ duration: 0.22 }}>
                        <ChevronDown className="w-4 h-4" />
                      </motion.span>
                    </button>

                    {/* Mobile sub-items */}
                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 pr-2 pb-1 pt-1 space-y-0.5">
                            {serviceItems.map((svc) => (
                              <Link
                                key={svc.href}
                                to={svc.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center gap-3 py-2 px-3 rounded-xl text-sm transition-colors"
                                style={{ color: textMuted, textDecoration: "none" }}
                                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = dropHover; }}
                                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                              >
                                <svc.icon className="w-3.5 h-3.5 shrink-0" style={{ color: iconColor }} />
                                <span style={{ fontSize: 12, fontWeight: 500 }}>{svc.label}</span>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key={item.path}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2.5 px-4 rounded-2xl text-sm font-medium transition-colors"
                      style={{
                        background: location.pathname === item.path ? pillBg : "transparent",
                        color: location.pathname === item.path ? activeColor : textMuted,
                      }}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              )}
              <div className="pt-3 mt-2" style={{ borderTop: isDay ? "1px solid rgba(30,26,20,0.10)" : "1px solid rgba(232,238,242,0.10)" }}>
                <Link to="/quote" onClick={() => setMobileMenuOpen(false)}>
                  <button className="btn-crystal w-full justify-center text-sm">Free Site Visit</button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp floating button */}
      <motion.a
        href="https://wa.me/919552526371" target="_blank" rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[999] w-14 h-14 rounded-full flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #25D366, #128C7E)", boxShadow: "0 4px 30px rgba(37,211,102,0.4)" }}
        whileHover={{ scale: 1.12, y: -3 }} whileTap={{ scale: 0.95 }}
        initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2, type: "spring", stiffness: 200 }}
      >
        <svg viewBox="0 0 32 32" fill="white" className="w-7 h-7">
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.494.65 4.84 1.79 6.876L2 30l7.376-1.759A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.554 11.554 0 01-5.888-1.604l-.42-.252-4.376 1.044 1.06-4.272-.276-.44A11.521 11.521 0 014.4 16C4.4 9.593 9.593 4.4 16 4.4S27.6 9.593 27.6 16 22.407 27.6 16 27.6zm6.296-8.628c-.344-.172-2.044-1.008-2.36-1.124-.316-.116-.548-.172-.78.172s-.892 1.12-1.096 1.352c-.204.228-.4.256-.744.084-.344-.172-1.452-.536-2.764-1.704-1.02-.912-1.712-2.04-1.912-2.384-.2-.344-.02-.532.15-.704.156-.156.344-.4.516-.6.172-.2.228-.344.344-.572.116-.228.06-.428-.028-.6-.088-.172-.78-1.876-1.068-2.568-.28-.672-.568-.58-.78-.592-.2-.012-.432-.016-.664-.016-.232 0-.608.088-.928.432s-1.216 1.188-1.216 2.896c0 1.708 1.248 3.36 1.42 3.596.172.232 2.452 3.744 5.944 5.252.832.36 1.48.572 1.984.732.836.268 1.596.228 2.196.14.672-.1 2.044-.836 2.332-1.644.288-.808.288-1.5.2-1.644-.088-.144-.316-.228-.66-.4z" />
        </svg>
        <motion.span
          className="absolute inset-0 rounded-full"
          animate={{ scale: [1, 1.4, 1.4], opacity: [0.5, 0, 0] }}
          transition={{ duration: 1.8, ease: "easeOut", repeat: Infinity, repeatDelay: 0.8 }}
          style={{ background: "rgba(37,211,102,0.38)", borderRadius: "50%" }}
        />
      </motion.a>
    </>
  );
}
