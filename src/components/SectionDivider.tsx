import { Heart } from "lucide-react";

export const SectionDivider = () => {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-4 bg-[#F5EFE6] px-6 py-8 text-[#5B1523]/55"
    >
      <span
        className="h-px w-20 md:w-32"
        style={{ background: "linear-gradient(to right, transparent, #C5A267)" }}
      ></span>
      <Heart size={16} strokeWidth={1.5} fill="currentColor" className="shrink-0 text-[#5B1523]/75" />
      <span
        className="h-px w-20 md:w-32"
        style={{ background: "linear-gradient(to left, transparent, #C5A267)" }}
      ></span>
    </div>
  );
};
