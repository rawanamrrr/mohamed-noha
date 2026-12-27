import { HERO_HEIGHT, HeroVideo } from "@/sections/HeroSection/components/HeroVideo";
import { HeroTint } from "@/sections/HeroSection/components/HeroTint";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";
import { HeroRsvpButton } from "@/sections/HeroSection/components/HeroRsvpButton";

export const HeroSection = () => {
  return (
    <section className={`relative items-center bg-[#F8F0EE] box-border caret-transparent flex justify-center ${HERO_HEIGHT} outline-[3px] overflow-hidden`}>
      <div className="absolute box-border caret-transparent outline-[3px] inset-0">
        <HeroVideo />
        <HeroTint />
      </div>
      <HeroTitle />
      <HeroRsvpButton />
    </section>
  );
};
