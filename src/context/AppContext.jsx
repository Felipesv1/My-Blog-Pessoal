import React, { createContext, useContext, useEffect, useState } from "react";
import { COPY } from "../data/content";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("pt");

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("fp-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
      const savedLang = localStorage.getItem("fp-lang");
      if (savedLang === "pt" || savedLang === "en") {
        setLang(savedLang);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "light" ? "#FAF8F5" : "#07060B");
    }
    try {
      localStorage.setItem("fp-theme", theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
    try {
      localStorage.setItem("fp-lang", lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  const toggleLang = () => setLang((prev) => (prev === "pt" ? "en" : "pt"));

  return (
    <AppContext.Provider
      value={{
        theme,
        lang,
        t: COPY[lang],
        toggleTheme,
        toggleLang,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
