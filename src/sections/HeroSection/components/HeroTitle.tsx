import type { CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { LETTERING } from "@/components/lettering";

type LetteringProps = { part: keyof typeof LETTERING };

// The names are drawn, not typed, so they keep the exact handwriting of the invitation artwork.
const Lettering = ({ part }: LetteringProps) => {
  const [viewBox, outline] = LETTERING[part];
  const width = Number(viewBox.split(" ")[2]) / 11.2;
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      fill="url(#name-gold)"
      className="mx-auto block h-auto"
      style={{ width: `calc(var(--u) * ${width.toFixed(2)})` }}
    >
      <path d={outline} />
    </svg>
  );
};

// Leaf branches meeting at a pearl, on a fine line.
const LEAVES = [[13, -1], [20, 1], [27, -1], [34, 1], [41, -1], [48, 1]] as const;
const Sprig = () => (
  <svg viewBox="0 0 208 24" aria-hidden="true" fill="none" stroke="#9A6B5F" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="block h-auto w-[calc(var(--u)*21)]">
    <defs>
      <linearGradient id="sprig-line"><stop stopColor="#9A6B5F" /><stop offset="1" stopColor="#9A6B5F" stopOpacity="0" /></linearGradient>
      <radialGradient id="sprig-pearl" cx=".36" cy=".32" r=".75"><stop stopColor="#fff" /><stop offset=".45" stopColor="#F3EAE1" /><stop offset="1" stopColor="#B9A493" /></radialGradient>
    </defs>
    {[1, -1].map((s) => (
      <g key={s} transform={`translate(104 9) scale(${s} 1)`}>
        <rect x="8" y="-.4" width="94" height=".8" fill="url(#sprig-line)" stroke="none" />
        <path d="M8 1C22 10 40 10 66 1" />
        {LEAVES.map(([x, d], i) => (
          <path key={x} transform={`translate(${x + 2} ${[4.6, 6.7, 7.7, 7.6, 6.6, 5][i]}) rotate(${d * 34 - 6})`} d="M0 0C3-3.4 8-3.8 12 0 8 2.6 3 2.4 0 0Z" />
        ))}
        <path transform="translate(64 1.6) rotate(-16)" d="M0 0C3-3 7-3.2 10.5 0 7 2.2 3 2 0 0Z" />
      </g>
    ))}
    <circle cx="104" cy="9" r="5.6" fill="url(#sprig-pearl)" stroke="none" />
  </svg>
);

// The gold of the names on the printed invitation.
const GoldInk = () => (
  <svg aria-hidden="true" className="absolute h-0 w-0">
    <linearGradient id="name-gold" x2=".35" y2="1">
      <stop stopColor="#B78F5D" />
      <stop offset=".5" stopColor="#A57E4D" />
      <stop offset="1" stopColor="#946D3E" />
    </linearGradient>
  </svg>
);

const NAME_PARTS = [
  { part: "first", key: "names.first", delay: 0.15, arabicSize: "" },
  { part: "and", key: "names.and", delay: 0.3, arabicSize: "rtl:text-[calc(var(--u)*4.3)] rtl:leading-none" },
  { part: "second", key: "names.second", delay: 0.4, arabicSize: "" },
] as const;

// Sizes follow the screen height (--u) so the whole card always fits inside the lace frame.
export const HeroTitle = () => {
  const { t, lang } = useLanguage();
  return (
    <div
      className="absolute inset-x-0 top-[21.5%] z-10 flex flex-col items-center text-center text-[#5B1523]"
      style={{ "--u": "clamp(5.4px, min(1svh, 2.05vw), 10.5px)" } as CSSProperties}
    >
      <GoldInk />
      <Reveal as="p" trigger="intro" duration={0.5} className="text-[calc(var(--u)*1.95)] uppercase leading-none tracking-[0.05em] text-[#5B1523]/85 rtl:text-[calc(var(--u)*2.7)]">
        {t("hero.weAreGettingMarried")}
      </Reveal>
      <h1 className="mt-[calc(var(--u)*4)] flex flex-col font-names font-normal text-[#A57E4D] ltr:gap-[calc(var(--u)*1.6)] rtl:text-[calc(var(--u)*6.2)] rtl:leading-[1.3]">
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
      <Reveal as="p" trigger="intro" duration={0.5} delay={0.6} className="mt-[calc(var(--u)*4.6)] text-[calc(var(--u)*3.2)] leading-none">
        {t("hero.day")}
      </Reveal>
      <Reveal as="p" trigger="intro" duration={0.5} delay={0.65} className="mt-[calc(var(--u)*1.1)] text-[calc(var(--u)*2.3)] leading-none">
        {t("hero.time")}
      </Reveal>
      <Reveal trigger="intro" variant="fade" duration={0.7} delay={0.75} className="mt-[calc(var(--u)*2.3)]">
        <Sprig />
      </Reveal>
      <Reveal as="p" trigger="intro" duration={0.5} delay={0.85} className="mt-[calc(var(--u)*2.3)] text-[calc(var(--u)*2.7)] leading-none">
        {t("venue.name")}
      </Reveal>
    </div>
  );
};
