import heroFrame from "@/assets/hero-frame.webp";
import heroFrameTall from "@/assets/hero-frame-tall.webp";
import heroFrameTablet from "@/assets/hero-frame-tablet.webp";
import heroFrameLandscape from "@/assets/hero-frame-landscape.webp";
import heroFrameWide from "@/assets/hero-frame-wide.webp";
import { useScreenShape } from "@/sections/HeroSection/components/screenShape";

export const INTRO_OPENED_EVENT = "intro:opened";
export const INTRO_FINISHED_EVENT = "intro:finished";

// The opening video and the hero share this height, so the picture keeps its size when one
// becomes the other. --intro-height is the visible screen height, set by OpeningOverlay.
export const HERO_HEIGHT = "h-screen h-[max(100svh,540px,var(--intro-height,0px))]";

const FRAMES = {
  tall: heroFrameTall,
  phone: heroFrame,
  tablet: heroFrameTablet,
  landscape: heroFrameLandscape,
  wide: heroFrameWide,
};

// Lace and pearl frame, always shown whole.
export const HeroVideo = () => (
  <img
    src={FRAMES[useScreenShape()]}
    alt=""
    className="box-border block h-full w-full max-w-none object-fill pointer-events-none"
  />
);
