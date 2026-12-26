import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

// Fine line with a star in the middle, as on the printed invitation.
const StarLine = () => (
  <svg viewBox="0 0 200 12" aria-hidden="true" fill="currentColor" className="mt-1 block h-auto w-[150px]">
    <defs>
      <linearGradient id="star-line"><stop stopColor="currentColor" stopOpacity="0" /><stop offset="1" stopColor="currentColor" stopOpacity=".8" /></linearGradient>
    </defs>
    {[1, -1].map((side) => (
      <rect key={side} x="-98" y="5.5" width="86" height="1" fill="url(#star-line)" transform={`translate(100 0) scale(${side} 1)`} />
    ))}
    <path d="M100 0C100.8 4 102 5.2 106 6 102 6.8 100.8 8 100 12 99.2 8 98 6.8 94 6 98 5.2 99.2 4 100 0Z" />
  </svg>
);

export const HeroRsvpButton = () => {
  const { t } = useLanguage();

  const scrollToRsvp = () => {
    document.getElementById("rsvp")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Reveal
      as="button"
      trigger="intro"
      variant="fade"
      duration={0.5}
      delay={0.6}
      className="absolute text-[#5B1523]/80 items-center bg-transparent caret-transparent gap-x-2 flex flex-col outline-[3px] gap-y-0.5 text-center z-10 p-0 top-[75%] w-fit mx-auto inset-x-0 hover:text-[#5B1523] transition-colors cursor-pointer"
    >
      <span
        onClick={scrollToRsvp}
        className="text-[11px] box-border caret-transparent block tracking-[0.8px] [@media(min-aspect-ratio:1/1)]:tracking-normal [@media(min-aspect-ratio:1/1)]:text-[10px] leading-4 min-h-[auto] min-w-[auto] outline-[3px] uppercase"
      >
        {t("hero.rsvp")}
      </span>
      <div
        onClick={scrollToRsvp}
        className="box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]"
      >
        <StarLine />
      </div>
    </Reveal>
  );
};
