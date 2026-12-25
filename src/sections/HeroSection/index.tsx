import { HERO_HEIGHT, HeroVideo } from "@/sections/HeroSection/components/HeroVideo";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";
import { HeroRsvpButton } from "@/sections/HeroSection/components/HeroRsvpButton";

export const HeroSection = () => {
  return (
    <section className={`relative items-center bg-[#F5EFE6] box-border caret-transparent flex justify-center ${HERO_HEIGHT} outline-[3px] overflow-hidden`}>
      <div className="absolute box-border caret-transparent outline-[3px] inset-0">
        <HeroVideo />
      </div>
      <HeroTitle />
      <HeroRsvpButton />
    </section>
  );
};
