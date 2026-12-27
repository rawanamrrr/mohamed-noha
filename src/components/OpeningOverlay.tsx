import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n";
import { HERO_HEIGHT, INTRO_FINISHED_EVENT, INTRO_OPENED_EVENT } from "@/sections/HeroSection/components/HeroVideo";
import { getScreenShape, useScreenShape } from "@/sections/HeroSection/components/screenShape";
import { HeroTint } from "@/sections/HeroSection/components/HeroTint";
import introVideo from "@/assets/intro-video.mp4";
import introPoster from "@/assets/intro-poster.webp";
import introVideoTall from "@/assets/intro-video-tall.mp4";
import introPosterTall from "@/assets/intro-poster-tall.webp";
import introVideoTablet from "@/assets/intro-video-tablet.mp4";
import introPosterTablet from "@/assets/intro-poster-tablet.webp";
import introVideoLandscape from "@/assets/intro-video-landscape.mp4";
import introPosterLandscape from "@/assets/intro-poster-landscape.webp";
import introVideoWide from "@/assets/intro-video-wide.mp4";
import introPosterWide from "@/assets/intro-poster-wide.webp";

// One per hero picture: each video ends on exactly the hero image behind it.
const VIDEOS = {
  tall: introVideoTall,
  phone: introVideo,
  tablet: introVideoTablet,
  landscape: introVideoLandscape,
  wide: introVideoWide,
};
const POSTERS = {
  tall: introPosterTall,
  phone: introPoster,
  tablet: introPosterTablet,
  landscape: introPosterLandscape,
  wide: introPosterWide,
};
// "Tap to open" sits just under the seal.
const TAP_TOP = {
  tall: "top-[71.7%]",
  phone: "top-[71.7%]",
  tablet: "top-[80%]",
  landscape: "top-[calc(100%-60px)]",
  wide: "top-[calc(100%-60px)]",
};
// The lace has left the screen by then; only its soft shadow is still fading.
const HERO_STARTS_AT = 2.1;

// Keeps the whole video in memory, so the tap never waits for the network
// (phones ignore preload="auto"). Falls back to normal streaming if that fails.
const loadedVideos: Record<string, Promise<string>> = {};
const loadVideo = (src: string) =>
  (loadedVideos[src] ??= fetch(src, { priority: "high" } as RequestInit)
    .then((response) => {
      if (!response.ok) throw new Error(`Video ${response.status}`);
      return response.blob();
    })
    .then((blob) => URL.createObjectURL(blob))
    .catch(() => src));

// Ask for it right away, ahead of the pictures further down the page.
loadVideo(VIDEOS[getScreenShape()]);

// Fills the screen the same way the hero picture does, so the two line up.
const MEDIA_CLASS =
  `absolute object-fill box-border caret-transparent ${HERO_HEIGHT} max-w-full outline-[3px] w-full top-0 inset-x-0 pointer-events-none`;

export const OpeningOverlay = ({ onStart }: { onStart?: () => void }) => {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [closing, setClosing] = useState(false);
  const [closed, setClosed] = useState(false);
  const finishedRef = useRef(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const shape = useScreenShape();

  const close = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    window.scrollTo(0, 0);
    setClosing(true);
    window.dispatchEvent(new Event(INTRO_FINISHED_EVENT));
  };

  const videoSrc = VIDEOS[shape];
  useEffect(() => {
    if (started) return;
    let current = true;
    loadVideo(videoSrc).then((url) => {
      const video = videoRef.current;
      if (!current || !video || video.src === url) return;
      video.src = url;
      video.load();
    });
    return () => {
      current = false;
    };
  }, [videoSrc, started]);

  // Never leave a guest stuck on the envelope if the video cannot play.
  useEffect(() => {
    if (!started || videoPlaying) return;
    const id = window.setTimeout(close, 8000);
    return () => window.clearTimeout(id);
  }, [started, videoPlaying]);

  // Follow the screen until the tap, then hold still so nothing resizes mid-video.
  useEffect(() => {
    if (started) return;
    const measure = () => {
      document.documentElement.style.setProperty("--intro-height", `${overlayRef.current?.clientHeight ?? 0}px`);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [started]);

  // Turning the phone or resizing the window later goes back to the hero's normal height.
  useEffect(() => {
    if (!closed) return;
    const width = window.innerWidth;
    const reset = () => {
      if (window.innerWidth === width) return;
      document.documentElement.style.removeProperty("--intro-height");
      window.removeEventListener("resize", reset);
    };
    window.addEventListener("resize", reset);
    return () => window.removeEventListener("resize", reset);
  }, [closed]);

  // The names come in while the video plays its last moments, so the two read as one shot.
  useEffect(() => {
    if (!started || closing) return;
    let frame = 0;
    const watch = () => {
      if ((videoRef.current?.currentTime ?? 0) >= HERO_STARTS_AT) return close();
      frame = window.requestAnimationFrame(watch);
    };
    frame = window.requestAnimationFrame(watch);
    return () => window.cancelAnimationFrame(frame);
  }, [started, closing]);

  // Fade the overlay out before removing it.
  useEffect(() => {
    if (!closing) return;
    const id = window.setTimeout(() => setClosed(true), 700);
    return () => window.clearTimeout(id);
  }, [closing]);

  if (closed) return null;

  const start = () => {
    if (started) return;
    setStarted(true);
    window.scrollTo(0, 0);
    onStart?.();
    window.dispatchEvent(new Event(INTRO_OPENED_EVENT));
    const video = videoRef.current;
    if (!video) return;
    if (video.readyState >= 2) {
      video.play().catch(close);
      return;
    }
    // Tapped before the download finished: open as soon as it is here.
    loadVideo(videoSrc).then((url) => {
      if (video.src !== url) video.src = url;
      video.play().catch(close);
    });
  };

  return (
    <div
      ref={overlayRef}
      onClick={start}
      onTouchStart={start}
      className={`cursor-pointer transition-opacity duration-700 ${closing ? "pointer-events-none opacity-0" : "opacity-100"} fixed touch-none overflow-hidden bg-[#F8F0EE] box-border caret-transparent outline-[3px] z-50 inset-0`}
    >
      <video
        ref={videoRef}
        onEnded={close}
        onPlaying={() => setVideoPlaying(true)}
        muted
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        className={MEDIA_CLASS}
      ></video>
      {/* Stays on top of the video, pixel-identical to its first frame, and only
          fades away once the video is *actually* rendering frames - so there is
          a smooth crossfade instead of a flash/blank gap while it starts up. */}
      <img
        src={POSTERS[shape]}
        alt=""
        className={`${MEDIA_CLASS} transition-opacity duration-100 ${videoPlaying ? "opacity-0" : "opacity-100"}`}
      />
      <HeroTint />
      <p className={`absolute font-heading text-[#1F0720] text-3xl box-border caret-transparent leading-10 outline-[3px] pointer-events-none text-center z-10 ${TAP_TOP[shape]} inset-x-0 transition-opacity duration-200 ${videoPlaying ? "opacity-0" : started ? "animate-pulse" : "opacity-100"}`}>
        {t("overlay.tapToOpen")}
      </p>
    </div>
  );
};
