import type { CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { LETTERING } from "@/components/lettering";

type LetteringProps = { part: keyof typeof LETTERING };

// The names are drawn, not typed, so they keep the exact handwriting of the invitation artwork.
const Lettering = ({ part }: LetteringProps) => {
  const [viewBox, outline] = LETTERING[part];
  const width = Number(viewBox.split(" ")[2]) / 9.5;
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      fill="currentColor"
      className="mx-auto block h-auto"
      style={{ width: `calc(var(--u) * ${width.toFixed(2)})` }}
    >
      <path d={outline} />
    </svg>
  );
};

// Leaf sprig between the time and the venue.
const Sprig = () => (
  <svg
    viewBox="0 0 64 20"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.1"
    strokeLinejoin="round"
    className="block h-auto w-[calc(var(--u)*6.4)]"
  >
    {[1, -1].map((s) => (
      <g key={s} transform={`translate(32 9) scale(${s} 1)`}>
        <path d="M0 0H12C17-2.6 25-3.4 31 .4 25 3 17 2.6 12 0" />
        <path d="M4.5-1.4C6-6 10-8 15-7.6 13.5-4 9.5-1.8 4.5-1.4Z" />
        <path d="M5 .6C10 1.6 13.5 5 14.5 9 10 9 6.5 5.5 5 .6Z" />
      </g>
    ))}
    <path d="M32 9.6C35 13 34.5 16.5 32 18.5 29.5 16.5 29 13 32 9.6Z" fill="currentColor" stroke="none" />
  </svg>
);

const NAME_PARTS = [
  { part: "first", key: "names.first", delay: 0.15, arabicSize: "" },
  { part: "and", key: "names.and", delay: 0.3, arabicSize: "rtl:text-[calc(var(--u)*5)] rtl:leading-none" },
  { part: "second", key: "names.second", delay: 0.4, arabicSize: "" },
] as const;

// Sizes follow the screen height (--u) so the whole card always fits inside the floral frame.
export const HeroTitle = () => {
  const { t, lang } = useLanguage();
  return (
    <div
      className="absolute inset-x-0 top-[21.5%] z-10 flex flex-col items-center text-center text-[#5B1523]"
      style={{ "--u": "clamp(5.4px, min(1svh, 2.05vw), 10.5px)" } as CSSProperties}
    >
      <Reveal as="p" trigger="intro" duration={0.5} className="text-[calc(var(--u)*1.95)] uppercase leading-none tracking-[0.05em] text-[#5B1523]/85 rtl:text-[calc(var(--u)*2.7)]">
        {t("hero.weAreGettingMarried")}
      </Reveal>
      <h1 className="mt-[calc(var(--u)*3.2)] flex flex-col font-names font-normal ltr:gap-[calc(var(--u)*1.6)] rtl:text-[calc(var(--u)*7.2)] rtl:leading-[1.3]">
        {NAME_PARTS.map(({ part, key, delay, arabicSize }) => (
          <Reveal key={part} as="span" trigger="intro" variant="fade" duration={0.7} delay={delay} className={`block px-6 ${arabicSize}`}>
            {lang === "ar" ? (
              t(key)
            ) : (
              <>
                <span className="sr-only">{t(key)}</span>
                <Lettering part={part} />
              </>
            )}
          </Reveal>
        ))}
      </h1>
      <Reveal as="p" trigger="intro" duration={0.5} delay={0.6} className="mt-[calc(var(--u)*3.8)] text-[calc(var(--u)*3.2)] leading-none">
        {t("hero.day")}
      </Reveal>
      <Reveal as="p" trigger="intro" duration={0.5} delay={0.65} className="mt-[calc(var(--u)*1.1)] text-[calc(var(--u)*2.3)] leading-none">
        {t("hero.time")}
      </Reveal>
      <Reveal trigger="intro" variant="fade" duration={0.7} delay={0.75} className="mt-[calc(var(--u)*2.3)] text-[#5B1523]/70">
        <Sprig />
      </Reveal>
      <Reveal as="p" trigger="intro" duration={0.5} delay={0.85} className="mt-[calc(var(--u)*2.3)] text-[calc(var(--u)*2.7)] leading-none">
        {t("venue.name")}
      </Reveal>
    </div>
  );
};
