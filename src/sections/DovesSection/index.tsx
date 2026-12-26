import { Reveal } from "@/components/Reveal";
import dayDoves from "@/assets/day-doves.svg";

// Two doves holding a ribbon, between the day details and the RSVP.
export const DovesSection = () => (
  <section className="overflow-hidden bg-[#F5EFE6] px-6 pt-4">
    <Reveal variant="fade" duration={1}>
      <img src={dayDoves} alt="" className="mx-auto block h-auto w-[78%] max-w-[320px] md:max-w-[440px]" />
    </Reveal>
  </section>
);
