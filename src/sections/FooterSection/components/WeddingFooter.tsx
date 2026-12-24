import { NamesLine } from "@/components/NamesLine";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import flowers from "@/assets/footer-flowers.webp";
import flowersWide from "@/assets/footer-flowers-wide.webp";

export const WeddingFooter = () => {
  const { t, lang } = useLanguage();
  return (
    <footer className="relative bg-[#F5EFE6] box-border caret-transparent outline-[3px] text-center">
      <Reveal>
        <div className="relative z-10 items-center box-border caret-transparent flex flex-col min-h-[auto] min-w-[auto] pt-10 text-[#4A101D] md:pt-12">
          <p className="text-3xl box-border caret-transparent leading-9 min-h-[auto] min-w-[auto] outline-[3px] mt-1 mb-1 font-names md:text-4xl">
            <span className={lang === "ar" ? "" : "sr-only"}>
              {t("names.first")} <span className="px-1">{t("names.and")}</span> {t("names.second")}
            </span>
            {lang !== "ar" && <NamesLine className="mx-auto mb-2 block h-auto w-[256px] text-[#5B1523] md:w-[330px]" />}
          </p>
          <p className="text-sm text-[#4A101D]/85 box-border caret-transparent tracking-[0.5px] leading-5 min-h-[auto] min-w-[auto] outline-[3px]">
            {t("hero.date")}
          </p>
        </div>
      </Reveal>
      {/* The hero's flowers, already fading into the cream page at the top. */}
      <Reveal variant="fade" duration={1}>
        <picture>
          <source media="(min-width: 768px)" srcSet={flowersWide} />
          <img src={flowers} alt="" className="mt-4 block h-auto w-full max-w-none md:mt-8" />
        </picture>
      </Reveal>
    </footer>
  );
};
