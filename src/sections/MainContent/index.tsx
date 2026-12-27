import { HeroSection } from "@/sections/HeroSection";
import { InvitationSection } from "@/sections/InvitationSection";
import { CountdownSection } from "@/sections/CountdownSection";
import { DayDetailsSection } from "@/sections/DayDetailsSection";
import { DovesSection } from "@/sections/DovesSection";
import { DressCodeSection } from "@/sections/DressCodeSection";
import { RsvpSection } from "@/sections/RsvpSection";
import { FooterSection } from "@/sections/FooterSection";

export const MainContent = () => {
  return (
    <main className="bg-[#F8F0EE] box-border caret-transparent outline-[3px]">
      <HeroSection />
      <InvitationSection />
      <CountdownSection />
      <DayDetailsSection />
      <DovesSection />
      <RsvpSection />
      <DressCodeSection />
      <FooterSection />
    </main>
  );
};
