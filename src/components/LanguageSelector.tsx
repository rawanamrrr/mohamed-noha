import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n";
import { INTRO_FINISHED_EVENT } from "@/sections/HeroSection/components/HeroVideo";

export const LanguageSelector = () => {
  const { lang, setLang, t } = useLanguage();
  // Hidden while the intro video is showing.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener(INTRO_FINISHED_EVENT, show);
    return () => window.removeEventListener(INTRO_FINISHED_EVENT, show);
  }, []);

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={t("lang.switchTo")}
      className={`fixed top-4 right-4 z-[60] transition-opacity duration-700 ${visible ? "opacity-100" : "pointer-events-none opacity-0"} flex overflow-hidden rounded-full border border-[#C5A267]/40 bg-[#C99FBE]/95 text-xs font-black text-[#180418] shadow-lg backdrop-blur-sm`}
    >
      {(["en", "ar"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-3 py-2 tracking-widest transition-colors ${
            lang === code ? "bg-[#F8F0EE] text-[#180418]" : "bg-transparent"
          }`}
        >
          {code === "en" ? "EN" : "عربي"}
        </button>
      ))}
    </div>
  );
};
