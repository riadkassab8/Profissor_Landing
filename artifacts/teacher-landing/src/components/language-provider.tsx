import { createContext, useContext, useState, useEffect } from "react";

type Lang = "en" | "ar";

type LanguageContextType = {
  lang: Lang;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  toggleLanguage: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("language");
      if (stored === "en" || stored === "ar") return stored as Lang;
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", lang);
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    if (lang === "ar") {
      document.documentElement.style.setProperty("--app-font-sans", "'Cairo', sans-serif");
    } else {
      document.documentElement.style.setProperty("--app-font-sans", "'Inter', sans-serif");
    }
  }, [lang]);

  const toggleLanguage = () => setLang((prev) => (prev === "en" ? "ar" : "en"));

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
