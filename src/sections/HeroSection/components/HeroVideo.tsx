import heroFloral from "@/assets/hero-floral.webp";
import heroFloralWide from "@/assets/hero-floral-wide.webp";

export const INTRO_OPENED_EVENT = "intro:opened";
export const INTRO_FINISHED_EVENT = "intro:finished";

// The opening video and the hero share this height, so the picture keeps its size when one
// becomes the other. --intro-height is the visible screen height, set by OpeningOverlay.
export const HERO_HEIGHT = "h-screen h-[max(100svh,540px,var(--intro-height,0px))]";

// Embossed floral card. The bottom melts into the cream of the next section.
export const HeroVideo = () => {
  return (
    <picture>
      <source media="(min-aspect-ratio: 1/1)" srcSet={heroFloralWide} />
      <img
        src={heroFloral}
        alt=""
        className="box-border block h-full w-full max-w-none object-cover pointer-events-none [@media(min-aspect-ratio:1/1)]:object-fill [mask-image:linear-gradient(to_bottom,#000_91%,transparent)]"
      />
    </picture>
  );
};
