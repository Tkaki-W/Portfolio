"use client"
// 表示する言語（日本語・英語）を、サイト全体で共有する
import { createContext, useContext, useEffect, useState } from "react";
import { ja, type Dict } from "./ja";
import { en } from "./en";

type Lang = "ja" | "en";
const dicts: Record<Lang, Dict> = { ja, en };

const LangContext = createContext<{ lang: Lang; t: Dict; toggle: () => void }>({
  lang: "ja", t: ja, toggle: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("ja");

  // 最初の言語：URL の ?lang=en ＞ 前回選んだ言語 ＞ 日本語
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("lang");
    const saved = localStorage.getItem("lang");
    if (q === "en" || q === "ja") setLang(q);
    else if (saved === "en" || saved === "ja") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);

  const toggle = () => setLang(lang === "ja" ? "en" : "ja");
  return <LangContext.Provider value={{ lang, t: dicts[lang], toggle }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
