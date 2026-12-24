import garland from "@/assets/pearl-garland.svg";

// Hanging pearls across the full width. The pattern repeats seamlessly: once on phones, more on wider screens (--n).
export const PearlGarland = () => (
  <div
    aria-hidden="true"
    className="w-full [--n:1] sm:[--n:2] lg:[--n:3] 2xl:[--n:4]"
    style={{
      aspectRatio: "calc(var(--n) * 372) / 200",
      backgroundImage: `url("${garland}")`,
      backgroundSize: "calc(100% / var(--n)) 100%",
      backgroundRepeat: "repeat-x",
    }}
  ></div>
);
