"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "he" | "en";

type LanguageContextValue = {
  lang: Lang;
  toggleLang: () => void;
};

const STORAGE_KEY = "daniella-hadar-lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "he",
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("he");

  // נטען העדפה שמורה רק לאחר ה-mount, כדי שה-SSR (עברית, RTL) יישאר עקבי
  // ולא ייצור הבדל בין מה שהשרת רינדר למה שהלקוח מציג בטעינה הראשונה.
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "he") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "he";
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === "he" ? "en" : "he"));

  return <LanguageContext.Provider value={{ lang, toggleLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
