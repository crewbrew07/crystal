import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "../context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDay = theme === "day";

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      title={isDay ? "Switch to Night" : "Switch to Day"}
      style={{
        width: 56,
        height: 28,
        borderRadius: 14,
        position: "relative",
        border: isDay
          ? "1.5px solid rgba(196,98,26,0.45)"
          : "1.5px solid rgba(29,168,198,0.35)",
        background: isDay
          ? "linear-gradient(135deg, #EDE3D3, #D4B896)"
          : "linear-gradient(135deg, #0B1215, #132028)",
        cursor: "pointer",
        flexShrink: 0,
        transition: "background 0.4s, border 0.4s",
      }}
    >
      {/* Track icons */}
      <span style={{
        position: "absolute", left: 7, top: "50%", transform: "translateY(-50%)",
        fontSize: 10, opacity: isDay ? 0.5 : 0,
        transition: "opacity 0.3s", pointerEvents: "none",
      }}>☀️</span>
      <span style={{
        position: "absolute", right: 7, top: "50%", transform: "translateY(-50%)",
        fontSize: 10, opacity: isDay ? 0 : 0.7,
        transition: "opacity 0.3s", pointerEvents: "none",
      }}>🌙</span>

      {/* Thumb */}
      <motion.span
        layout
        animate={{ x: isDay ? 28 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        style={{
          position: "absolute",
          top: 3,
          left: 0,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: isDay
            ? "linear-gradient(135deg, #C4621A, #D4970A)"
            : "linear-gradient(135deg, #1DA8C6, #0F7A92)",
          boxShadow: isDay
            ? "0 2px 8px rgba(196,98,26,0.55)"
            : "0 2px 8px rgba(29,168,198,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <AnimatePresence mode="wait">
          {isDay ? (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              style={{ fontSize: 10, lineHeight: 1 }}
            >☀️</motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
              transition={{ duration: 0.2 }}
              style={{ fontSize: 9, lineHeight: 1 }}
            >🌙</motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </motion.button>
  );
}
