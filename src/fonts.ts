import type { Lang } from "@/i18n";

// Every font a language needs, with sample text so the right character set is fetched.
const FONTS: Record<Lang, { faces: string[]; sample: string }> = {
  en: {
    faces: ['400 16px "Crimson Text"', '600 16px "Crimson Text"', '700 16px "Crimson Text"', '400 16px "Allura"'],
    sample: "Mohamed & Noha 8",
  },
  ar: {
    faces: ['400 16px "XB Shafigh"', '700 16px "XB Shafigh"', '400 16px "Aref Ruqaa"'],
    sample: "محمد و نهى ٨",
  },
};

const pending: Partial<Record<Lang, Promise<unknown>>> = {};

// Resolves once the language's fonts are ready to paint. Never rejects; a failed download can be retried.
export const loadFonts = (lang: Lang): Promise<unknown> => {
  if (!document.fonts?.load) return Promise.resolve();
  const { faces, sample } = FONTS[lang];
  return (pending[lang] ??= Promise.all(faces.map((face) => document.fonts.load(face, sample))).catch(() => {
    delete pending[lang];
  }));
};
