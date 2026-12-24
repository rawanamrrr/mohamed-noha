import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { LocationCard } from "@/sections/DayDetailsSection/components/LocationCard";
import { LocationActions } from "@/sections/DayDetailsSection/components/LocationActions";

export const DayDetailsSection = () => {
  const { t } = useLanguage();
  return (
    <section className="relative -mt-px bg-[#F5EFE6] px-6 pb-12 pt-6 text-center text-[#5B1523] md:pb-20 md:pt-10">
      <Reveal>
        <h2 className="mb-3 font-heading text-[62px] font-normal leading-none rtl:text-[40px] rtl:leading-tight md:text-[88px] rtl:md:text-7xl">
          {t("day.title")}
        </h2>
        <p className="text-sm uppercase leading-5 tracking-[1.4px] opacity-80 rtl:text-base md:text-base">
          {t("day.subtitle")}
        </p>
      </Reveal>
      <Reveal>
        <LocationCard />
      </Reveal>
      <Reveal>
        <LocationActions />
      </Reveal>
    </section>
  );
};
