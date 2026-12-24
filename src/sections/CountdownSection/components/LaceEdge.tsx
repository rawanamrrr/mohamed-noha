import laceTop from "@/assets/countdown-lace-top.webp";
import laceBottom from "@/assets/countdown-lace-bottom.webp";

type LaceEdgeProps = {
  side: "top" | "bottom";
  // Background of the neighbouring section, seen beyond the lace's outer scallops.
  pageColor: string;
};

const BURGUNDY = "#6C2738";

// Full-width lace strip. The pattern repeats seamlessly: once on phones, more on wider screens (--n).
export const LaceEdge = ({ side, pageColor }: LaceEdgeProps) => {
  const top = side === "top";
  const fill = top
    ? `linear-gradient(to bottom, ${pageColor} 47%, ${BURGUNDY} 47%)`
    : `linear-gradient(to bottom, ${BURGUNDY} 53%, ${pageColor} 53%)`;
  return (
    <div
      aria-hidden="true"
      className="w-full [--n:1] sm:[--n:2] lg:[--n:3] 2xl:[--n:4]"
      style={{
        aspectRatio: `calc(var(--n) * 1200) / ${top ? 523 : 547}`,
        backgroundImage: `url(${top ? laceTop : laceBottom}), ${fill}`,
        backgroundSize: "calc(100% / var(--n)) 100%, 100% 100%",
        backgroundRepeat: "repeat-x, no-repeat",
      }}
    ></div>
  );
};
