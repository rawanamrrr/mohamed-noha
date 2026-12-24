import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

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
        className="animate-soft-bounce box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px]"
      >
        <ChevronDown size={14} strokeWidth={1.75} className="text-[#5B1523]/70" />
      </div>
    </Reveal>
  );
};
