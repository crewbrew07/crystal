import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Theme = "night" | "day";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "night",
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("cp-theme");
      if (saved === "day" || saved === "night") return saved;
    } catch {}
    return "night";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cp-theme", theme);
  }, [theme]);

  const toggle = () => setTheme((t) => (t === "night" ? "day" : "night"));

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
