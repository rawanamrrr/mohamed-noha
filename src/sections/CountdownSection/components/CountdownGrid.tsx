import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { CountdownItem } from "@/sections/CountdownSection/components/CountdownItem";

// Friday 8 Jan 2027, 8:00 PM Cairo time (UTC+2).
const WEDDING_DATE = new Date("2027-01-08T20:00:00+02:00").getTime();

const getRemaining = () => {
  const diff = Math.max(WEDDING_DATE - Date.now(), 0);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
};

const pad = (n: number) => String(n).padStart(2, "0");

const toArabicDigits = (s: string) => s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

export const CountdownGrid = () => {
  const { t, lang } = useLanguage();
  const [remaining, setRemaining] = useState(getRemaining);

  useEffect(() => {
    const id = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { value: remaining.days, label: t("count.days") },
    { value: remaining.hours, label: t("count.hours") },
    { value: remaining.minutes, label: t("count.minutes") },
    { value: remaining.seconds, label: t("count.seconds") },
  ];

  return (
    <div className="grid grid-cols-4 w-[80cqw] mt-[6cqw]">
      {units.map((unit, index) => (
        <Reveal key={index} variant="scale" delay={index * 0.12}>
          <CountdownItem value={lang === "ar" ? toArabicDigits(pad(unit.value)) : pad(unit.value)} label={unit.label} />
        </Reveal>
      ))}
    </div>
  );
};
