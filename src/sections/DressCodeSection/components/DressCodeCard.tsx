import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import dressCouple from "@/assets/dress-couple.webp";

export const DressCodeCard = () => {
  const { t } = useLanguage();
  return (
    <div className="px-4 text-center text-[#5B1523]">
      <Reveal>
        <h2 className="font-heading font-normal text-[46px] leading-[1.1] md:text-[64px] rtl:text-[38px] rtl:leading-tight rtl:md:text-[52px]">
          {t("dress.title")}
        </h2>
      </Reveal>
      <Reveal variant="fade" duration={0.9} delay={0.15}>
        <img src={dressCouple} alt="" className="mx-auto my-6 block h-[180px] w-auto md:my-8 md:h-[250px]" />
      </Reveal>
      <Reveal delay={0.25}>
        <p className="whitespace-pre text-[17.5px] leading-[1.5] text-[#5B1523]/85 md:text-[22px] rtl:text-[19px] rtl:md:text-[24px]">
          {t("dress.desc")}
        </p>
      </Reveal>
    </div>
  );
};
