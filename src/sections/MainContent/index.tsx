import { HeroSection } from "@/sections/HeroSection";
import { InvitationSection } from "@/sections/InvitationSection";
import { CountdownSection } from "@/sections/CountdownSection";
import { DayDetailsSection } from "@/sections/DayDetailsSection";
import { ScheduleSection } from "@/sections/ScheduleSection";
import { DressCodeSection } from "@/sections/DressCodeSection";
import { RsvpSection } from "@/sections/RsvpSection";
import { FooterSection } from "@/sections/FooterSection";

export const MainContent = () => {
  return (
    <main className="bg-[#F5EFE6] box-border caret-transparent outline-[3px]">
      <HeroSection />
      <InvitationSection />
      <CountdownSection />
      <DayDetailsSection />
      <ScheduleSection />
      <RsvpSection />
      <DressCodeSection />
      <FooterSection />
    </main>
  );
};
