import { CalendarDays, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";

export const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Triumph+Luxury+Hotel,+Fifth+Settlement,+New+Cairo";
// .ics file: opens in the phone's own calendar app (Apple Calendar, Samsung, etc.).
// Times are in UTC: 8:00 PM - 1:00 AM Cairo time (UTC+2) on Friday 8 Jan 2027.
const CRLF = String.fromCharCode(13, 10);
const icsLines = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Wedding//EN",
  "CALSCALE:GREGORIAN",
  "BEGIN:VEVENT",
  "UID:wedding-mohamed-noha-20270108@invitation",
  "DTSTAMP:20261224T000000Z",
  "DTSTART:20270108T180000Z",
  "DTEND:20270108T230000Z",
  "SUMMARY:Wedding - Mohamed & Noha",
  "LOCATION:Triumph Luxury Hotel - Fifth Settlement, New Cairo, Cairo",
  "BEGIN:VALARM",
  "TRIGGER:-P1D",
  "ACTION:DISPLAY",
  "DESCRIPTION:Wedding tomorrow",
  "END:VALARM",
  "END:VEVENT",
  "END:VCALENDAR",
];
const calendarUrl = "data:text/calendar;charset=utf-8," + encodeURIComponent(icsLines.join(CRLF));

const buttonClass =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 rtl:gap-1.5 rtl:px-3 rtl:md:px-7 text-[15.5px] leading-6 transition-colors md:px-7 md:py-3 md:text-lg";

export const LocationActions = () => {
  const { t } = useLanguage();

  return (
    <div className="mt-6 flex flex-wrap justify-center gap-2.5 md:mt-8 md:gap-4">
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonClass} border-[#5B1523] bg-[#5B1523] text-[#F5EFE6] hover:bg-[#6C2738]`}
      >
        <MapPin size={17} strokeWidth={1.5} aria-hidden="true" />
        {t("loc.maps")}
      </a>
      <a
        href={calendarUrl}
        download="wedding.ics"
        className={`${buttonClass} border-[#5B1523]/40 text-[#5B1523] hover:bg-[#5B1523]/5`}
      >
        <CalendarDays size={17} strokeWidth={1.5} aria-hidden="true" />
        {t("loc.calendar")}
      </a>
    </div>
  );
};
