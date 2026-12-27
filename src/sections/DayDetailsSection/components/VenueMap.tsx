import { useLanguage } from "@/i18n";
import venueMap from "@/assets/venue-map.svg";
import { mapsUrl } from "@/sections/DayDetailsSection/components/LocationActions";

const labelClass =
  "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap leading-none [text-shadow:0_0_3px_#FCF6F5,0_0_3px_#FCF6F5,0_0_5px_#FCF6F5]";

// A light drawing of the real streets (OpenStreetMap data), so it shows at once. Tapping it opens Google Maps.
export const VenueMap = () => {
  const { t } = useLanguage();

  return (
    <div className="relative mx-auto mt-6 aspect-[4/3] w-full max-w-[600px] overflow-hidden rounded-lg bg-[#F2E7E7] md:mt-8">
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t("loc.maps")}: ${t("venue.name")}`}
        className="absolute inset-0 block"
      >
        <img src={venueMap} alt="" className="block h-full w-full" />
        <span className={`${labelClass} left-[23.5%] top-[56%] -rotate-[65deg] text-[12px] md:text-[17px]`}>
          {t("map.ringRoad")}
        </span>
        <span className={`${labelClass} left-[54%] top-[32%] text-[11.5px] md:text-[16px]`}>CZN Burak</span>
        <svg
          viewBox="0 0 24 32"
          aria-hidden="true"
          className="absolute left-[58%] top-[50%] w-6 -translate-x-1/2 -translate-y-full drop-shadow-[0_2px_2px_rgba(92,44,88,0.35)] md:w-9"
        >
          <path d="M12 31S1 18.5 1 11.5a11 11 0 0 1 22 0C23 18.5 12 31 12 31z" fill="#B0709F" stroke="#FCF6F5" strokeWidth="1.5" />
          <circle cx="12" cy="11.5" r="4" fill="#FCF6F5" />
        </svg>
        <span className={`${labelClass} left-[58%] top-[55.5%] text-[14px] font-semibold md:text-[21px]`}>
          {t("venue.name")}
        </span>
      </a>
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        dir="ltr"
        className="absolute bottom-0 right-0 rounded-tl bg-[#F8F0EE]/80 px-1.5 py-0.5 text-[10px] leading-4"
      >
        © OpenStreetMap
      </a>
    </div>
  );
};
