import heroFloral from "@/assets/hero-floral.webp";
import heroFloralWide from "@/assets/hero-floral-wide.webp";

export const INTRO_OPENED_EVENT = "intro:opened";
export const INTRO_FINISHED_EVENT = "intro:finished";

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
