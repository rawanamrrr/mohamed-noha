import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { RsvpForm } from "@/sections/RsvpSection/components/RsvpForm";

export const RsvpSection = () => {
  const { t } = useLanguage();

  return (
    <section id="rsvp" className="bg-[#F5EFE6] py-16 md:py-24">
      <div className="mx-auto max-w-md px-4">
        <Reveal>
          <div className="mb-8 text-center">
            <h2 className="mb-3 font-heading text-4xl leading-10 text-[#4A101D] ltr:text-[min(10.2vw,42px)] ltr:leading-[46px] ltr:md:text-[50px] md:text-6xl md:leading-[60px]">
              {t("hero.rsvp")}
            </h2>
            <p className="text-sm uppercase leading-5 tracking-[0.4px] md:tracking-[1.4px] text-[#4A101D]/80">
              {t("rsvp.subtitle")}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <RsvpForm />
        </Reveal>
      </div>
    </section>
  );
};
