import { HeroVideo } from "@/sections/HeroSection/components/HeroVideo";
import { HeroTitle } from "@/sections/HeroSection/components/HeroTitle";
import { HeroRsvpButton } from "@/sections/HeroSection/components/HeroRsvpButton";

export const HeroSection = () => {
  return (
    <section className="relative items-center bg-[#F5EFE6] box-border caret-transparent flex justify-center h-screen h-[100svh] min-h-[540px] outline-[3px] overflow-hidden">
      <div className="absolute box-border caret-transparent outline-[3px] inset-0">
        <HeroVideo />
      </div>
      <HeroTitle />
      <HeroRsvpButton />
    </section>
  );
};
