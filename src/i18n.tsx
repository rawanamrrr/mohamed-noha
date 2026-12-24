import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { loadFonts } from "@/fonts";

export type Lang = "en" | "ar";

// Add new keys here and use them with t("key") in any component.
const translations = {
  en: {
    "hero.weAreGettingMarried": "We are getting married",
    "hero.together": "Together with their families",
    "invite.text": "Mohamed & Noha request the pleasure of your company as they celebrate their marriage and begin this new chapter surrounded by the people they love most.",
    "hero.day": "Friday, January 8th",
    "hero.time": "At 8:00 PM",
    "hero.shortDate": "08.01.2027",
    "hero.city": "New Cairo, Egypt",
    "hero.rsvp": "Confirm your attendance",
    "overlay.tapToOpen": "Tap to open",
    "lang.switchTo": "Switch language",
    "count.days": "Days",
    "count.hours": "Hours",
    "count.minutes": "Minutes",
    "count.seconds": "Seconds",
    "count.title": "Countdown",
    "count.subtitle": "To the most special day of our lives",
    "day.title": "Day details",
    "day.subtitle": "Everything you need to know",
    "map.ringRoad": "Ring Road",
    "loc.maps": "Open in Maps",
    "loc.calendar": "Add to calendar",
    "sch.title": "The Day",
    "sch.subtitle": "A day to celebrate,\nfrom the first hello to the last dance.",
    "dress.title": "Dress Code",
    "dress.desc": "Your best outfit, your best moves,\nyour best excuse to celebrate.",
    "acc.title": "Accommodation",
    "acc.subtitle": "Where to stay",
    "acc.optA": "Option A",
    "acc.optB": "Option B",
    "acc.locA": " Port Andratx · coast, seaside atmosphere",
    "acc.locB": " Inland Mallorca · 10 min from the wedding",
    "acc.aPre": "Type: ",
    "acc.aBold": "Aparthotel",
    "acc.aSuf": " (usually cheaper). There are apartments for 2 and for 4 people.",
    "acc.bPre": "Prettier and ",
    "acc.bBold": "with a pool",
    "tr.title": "Transport",
    "tr.subtitle": "How to get there",
    "tr.before": "We will provide a",
    "tr.bus": "round-trip bus",
    "tr.after": "so you don't have to worry about transportation.",
    "gift.title": "Gifts",
    "gift.subtitle": "A gift with love",
    "gift.desc": "Your presence is our greatest gift. For those who wish to give us a gift, you can do so in the following ways:",
    "gift.envelope": "Envelope",
    "gift.preferred": "preferred",
    "gift.bank": "Bank transfer",
    "credit.madeBy": "Made with love by",
    "rsvp.subtitle": "We look forward to celebrating with you",
    "rsvp.attend": "Will you attend? *",
    "rsvp.yes": "Yes, I will attend",
    "rsvp.no": "No, I can't attend",
    "rsvp.name": "Full name *",
    "names.and": "&",
    "rsvp.namePh": "Your name",
    "rsvp.guests": "Number of guests (including you)",
    "rsvp.message": "Message for the couple (optional)",
    "rsvp.messagePh": "Write a few words...",
    "rsvp.send": "Send confirmation",
    "rsvp.thanks": "Thank you! We have received your confirmation.",
    "rsvp.sending": "Sending...",
    "rsvp.error": "Something went wrong. Please try again.",
    "rsvp.written": "Written message",
    "rsvp.drawn": "Handwritten message",
    "rsvp.undo": "Undo",
    "rsvp.clear": "Clear",
    "rsvp.penColor": "Pen color",
    "names.first": "Mohamed",
    "names.second": "Noha",
    "hero.date": "Friday, January 8, 2027 · 8:00 PM",
    "loc.hours": "Friday, January 8th · 8:00 PM",
    "venue.name": "Triumph Luxury Hotel",
    "venue.address": "Fifth Settlement, New Cairo, Cairo",
    "sch.entrance": "The Grand Entrance",
    "sch.entranceDesc": "Welcoming the bride and groom",
    "sch.entranceTime": "8:00 PM - 8:30 PM",
    "sch.party1": "Party",
    "sch.party1Desc": "Music, dancing and celebration",
    "sch.party1Time": "8:30 PM - 10:00 PM",
    "sch.second": "The Second Half",
    "sch.secondDesc": "And the night goes on",
    "sch.secondTime": "10:00 PM - 12:00 AM",
    "sch.party2": "The Grand Finale",
    "sch.party2Desc": "Let's dance until the end of the night",
    "sch.party2Time": "12:00 AM - 1:00 AM",
  },
  ar: {
    "hero.weAreGettingMarried": "نتشرف بدعوتكم لزفافنا",
    "hero.together": "بحضور الأهل والأحبة",
    "invite.text": "يتشرف محمد ونهى بدعوتكم لمشاركتهما فرحة زفافهما وبداية فصل جديد من حياتهما، محاطين بأحب الناس إلى قلبيهما.",
    "hero.day": "الجمعة، ٨ يناير",
    "hero.time": "الساعة ٨:٠٠ مساءً",
    "hero.shortDate": "٨ يناير ٢٠٢٧",
    "hero.city": "القاهرة الجديدة، مصر",
    "hero.rsvp": "أكد حضورك",
    "overlay.tapToOpen": "اضغط للفتح",
    "lang.switchTo": "تغيير اللغة",
    "count.days": "أيام",
    "count.hours": "ساعات",
    "count.minutes": "دقائق",
    "count.seconds": "ثوانٍ",
    "count.title": "العد التنازلي",
    "count.subtitle": "إلى أجمل يوم في حياتنا",
    "day.title": "تفاصيل اليوم",
    "day.subtitle": "كل ما تحتاج إلى معرفته",
    "map.ringRoad": "الطريق الدائري",
    "loc.maps": "افتح في الخرائط",
    "loc.calendar": "أضف إلى التقويم",
    "sch.title": "يومنا",
    "sch.subtitle": "يوم نحتفل به معًا،\nمن أول سلام إلى آخر رقصة.",
    "dress.title": "قواعد اللباس",
    "dress.desc": "أجمل إطلالة، وأحلى رقصة،\nوأجمل سبب للاحتفال.",
    "acc.title": "الإقامة",
    "acc.subtitle": "أين تقيمون",
    "acc.optA": "الخيار أ",
    "acc.optB": "الخيار ب",
    "acc.locA": " بورت أندراتش · ساحلية بأجواء بحرية",
    "acc.locB": " داخل مايوركا · على بعد 10 دقائق من الحفل",
    "acc.aPre": "النوع: ",
    "acc.aBold": "شقق فندقية",
    "acc.aSuf": " (عادةً أوفر). تتوفر شقق لشخصين وأربعة أشخاص.",
    "acc.bPre": "أجمل و",
    "acc.bBold": "مع مسبح",
    "tr.title": "المواصلات",
    "tr.subtitle": "كيف تصلون",
    "tr.before": "سنوفر",
    "tr.bus": "حافلة ذهاب وإياب",
    "tr.after": "حتى لا تقلقوا بشأن المواصلات.",
    "gift.title": "الهدايا",
    "gift.subtitle": "هدية بكل محبة",
    "gift.desc": "حضوركم هو أعظم هدية لنا. ولمن يرغب في تقديم هدية، يمكنه ذلك بالطرق التالية:",
    "gift.envelope": "ظرف",
    "gift.preferred": "مفضّل",
    "gift.bank": "تحويل بنكي",
    "credit.madeBy": "صُنع بحب بواسطة",
    "rsvp.subtitle": "نتطلع للاحتفال معكم",
    "rsvp.attend": "هل ستحضر؟ *",
    "rsvp.yes": "نعم، سأحضر",
    "rsvp.no": "لا، لن أستطيع الحضور",
    "rsvp.name": "الاسم الكامل *",
    "names.and": "و",
    "rsvp.namePh": "اسمك",
    "rsvp.guests": "عدد الضيوف (بمن فيهم أنت)",
    "rsvp.message": "رسالة للعروسين (اختياري)",
    "rsvp.messagePh": "اكتب بضع كلمات...",
    "rsvp.send": "إرسال التأكيد",
    "rsvp.thanks": "شكرًا لكم! لقد استلمنا تأكيدكم.",
    "rsvp.sending": "جارٍ الإرسال...",
    "rsvp.error": "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    "rsvp.written": "رسالة مكتوبة",
    "rsvp.drawn": "رسالة بخط اليد",
    "rsvp.undo": "تراجع",
    "rsvp.clear": "مسح",
    "rsvp.penColor": "لون القلم",
    "names.first": "محمد",
    "names.second": "نهى",
    "hero.date": "الجمعة، ٨ يناير ٢٠٢٧ · ٨:٠٠ م",
    "loc.hours": "الجمعة، ٨ يناير · ٨:٠٠ مساءً",
    "venue.name": "فندق تريومف لوكجري",
    "venue.address": "التجمع الخامس، القاهرة الجديدة، القاهرة",
    "sch.entrance": "دخول العروسين",
    "sch.entranceDesc": "لحظة استقبال العروسين",
    "sch.entranceTime": "٨:٠٠ م - ٨:٣٠ م",
    "sch.party1": "الحفلة",
    "sch.party1Desc": "موسيقى ورقص واحتفال",
    "sch.party1Time": "٨:٣٠ م - ١٠:٠٠ م",
    "sch.second": "النصف الثاني",
    "sch.secondDesc": "والسهرة مستمرة",
    "sch.secondTime": "١٠:٠٠ م - ١٢:٠٠ ص",
    "sch.party2": "الختام الكبير",
    "sch.party2Desc": "لنرقص حتى نهاية الليلة",
    "sch.party2Time": "١٢:٠٠ ص - ١:٠٠ ص",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const readStoredLang = (): Lang => {
  try {
    return localStorage.getItem("lang") === "ar" ? "ar" : "en";
  } catch {
    return "en";
  }
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  const wanted = useRef(lang);

  // Before paint, so the new text never shows for a moment in the old language's font.
  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  // Fetch the other language's fonts in the background once the page itself has loaded.
  useEffect(() => {
    loadFonts(lang);
    const loadOther = () => loadFonts(lang === "ar" ? "en" : "ar");
    if (document.readyState === "complete") {
      loadOther();
      return;
    }
    window.addEventListener("load", loadOther, { once: true });
    return () => window.removeEventListener("load", loadOther);
  }, [lang]);

  // Switch only when the fonts are ready (or after 3s on a very slow connection).
  const setLang = (next: Lang) => {
    wanted.current = next;
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 3000));
    Promise.race([loadFonts(next), timeout]).then(() => {
      if (wanted.current === next) setLangState(next);
    });
    try {
      localStorage.setItem("lang", next);
    } catch {
      // ignore storage errors
    }
  };

  const t = (key: TranslationKey) => translations[lang][key];

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
};
