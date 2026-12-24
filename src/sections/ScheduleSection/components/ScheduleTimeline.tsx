import { useLanguage, type TranslationKey } from "@/i18n";
import { ScheduleItem } from "@/sections/ScheduleSection/components/ScheduleItem";
import ceremony from "@/assets/day-ceremony.webp";
import toast from "@/assets/day-toast.webp";
import bouquet from "@/assets/day-bouquet.webp";
import dancing from "@/assets/day-dancing.webp";

const items = [
  { icon: ceremony, key: "entrance" },
  { icon: toast, key: "party1" },
  { icon: bouquet, key: "second" },
  { icon: dancing, key: "party2" },
];

export const ScheduleTimeline = () => {
  const { t } = useLanguage();

  return (
    <div className="relative mx-auto max-w-[400px] md:max-w-[620px]">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#5B1523]/35"
      ></span>
      <ul className="flex flex-col gap-10 md:gap-14">
        {items.map(({ icon, key }, index) => (
          <ScheduleItem
            key={key}
            delay={Math.min(index * 0.08, 0.3)}
            icon={icon}
            // The texts hold "start - end"; the timeline shows when each part starts.
            time={t(`sch.${key}Time` as TranslationKey).split(" - ")[0]}
            title={t(`sch.${key}` as TranslationKey)}
            description={t(`sch.${key}Desc` as TranslationKey)}
          />
        ))}
      </ul>
    </div>
  );
};
