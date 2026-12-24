import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import dayDoves from "@/assets/day-doves.svg";
import { PearlGarland } from "@/sections/ScheduleSection/components/PearlGarland";
import { ScheduleTimeline } from "@/sections/ScheduleSection/components/ScheduleTimeline";

export const ScheduleSection = () => {
  const { t } = useLanguage();
  return (
    <section className="box-border overflow-hidden bg-[#F5EFE6]">
      <Reveal variant="fade" duration={1}>
        <PearlGarland />
      </Reveal>
      <Reveal>
        <div className="mx-auto mb-14 max-w-screen-lg px-6 text-center md:mb-20 md:mt-4">
          <h2 className="mb-4 font-heading text-[62px] font-normal leading-none text-[#5B1523] rtl:text-[40px] rtl:leading-tight md:text-[88px] rtl:md:text-7xl">
            {t("sch.title")}
          </h2>
          <p className="whitespace-pre-line text-[15.5px] leading-[22px] text-[#5B1523]/85 rtl:text-base rtl:leading-7 md:text-lg md:leading-8">
            {t("sch.subtitle")}
          </p>
        </div>
      </Reveal>
      <ScheduleTimeline />
      <Reveal variant="fade" duration={1}>
        <img src={dayDoves} alt="" className="mx-auto mt-12 block h-auto w-[78%] max-w-[320px] md:mt-16 md:max-w-[440px]" />
      </Reveal>
    </section>
  );
};
