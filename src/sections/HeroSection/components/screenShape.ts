import { useSyncExternalStore } from "react";

// The lace frame is drawn for five screen shapes. The closest one is then fitted to the
// screen, so the whole frame always shows and is only stretched a little.
export type ScreenShape = "tall" | "phone" | "tablet" | "landscape" | "wide";

export const getScreenShape = (): ScreenShape => {
  const ratio = window.innerWidth / Math.max(window.innerHeight, 540);
  if (ratio < 0.53) return "tall";
  if (ratio < 0.67) return "phone";
  if (ratio < 1) return "tablet";
  return ratio < 1.6 ? "landscape" : "wide";
};

let shape = getScreenShape();
let width = window.innerWidth;
let opened = false;
const listeners = new Set<() => void>();

// Must match INTRO_OPENED_EVENT in HeroVideo.
window.addEventListener("intro:opened", () => {
  opened = true;
});

window.addEventListener("resize", () => {
  // Once the invitation is open, hiding browser bars while scrolling must not swap the picture.
  if (opened && window.innerWidth === width) return;
  width = window.innerWidth;
  shape = getScreenShape();
  listeners.forEach((notify) => notify());
});

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => void listeners.delete(notify);
};

export const useScreenShape = () => useSyncExternalStore(subscribe, () => shape);
