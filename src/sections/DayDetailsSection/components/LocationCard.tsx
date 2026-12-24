import { useLanguage } from "@/i18n";
import { VenueMap } from "@/sections/DayDetailsSection/components/VenueMap";

export const LocationCard = () => {
  const { t } = useLanguage();

  return (
    <div className="mt-7 md:mt-10">
      <p className="text-[26px] leading-8 md:text-[34px] md:leading-10">{t("venue.name")}</p>
      <p className="mt-1 text-[17px] leading-6 opacity-85 md:text-xl md:leading-7">{t("venue.address")}</p>
      <VenueMap />
      <p className="mt-6 text-[23px] leading-8 md:mt-8 md:text-[28px]">{t("loc.hours")}</p>
    </div>
  );
};
