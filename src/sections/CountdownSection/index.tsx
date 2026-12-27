import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { CountdownGrid } from "@/sections/CountdownSection/components/CountdownGrid";
import { LaceEdge } from "@/sections/CountdownSection/components/LaceEdge";
import { RibbonFrame } from "@/sections/CountdownSection/components/RibbonFrame";

export const CountdownSection = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-[linear-gradient(#F8F0EE_2px,#B985AB_2px,#B985AB_calc(100%-2px),#F8F0EE_calc(100%-2px))] text-[#180418] box-border caret-transparent outline-[3px] overflow-hidden">
      <LaceEdge side="top" pageColor="#F8F0EE" />
      {/* Text inside is sized in cqw, so it always keeps its place within the ribbons. */}
      <div className="relative mx-auto -my-2 w-[79vw] max-w-[520px] [container-type:inline-size] md:my-2">
        <Reveal variant="fade" duration={1}>
          <RibbonFrame className="block w-full h-auto text-[#FFF8F6] opacity-90" />
        </Reveal>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <Reveal>
            <h2 className="font-heading font-normal text-[17.5cqw] leading-none [-webkit-text-stroke:0.35px_currentColor] rtl:text-[11cqw] rtl:leading-tight">
              {t("count.title")}
            </h2>
          </Reveal>
          <CountdownGrid />
        </div>
      </div>
      <LaceEdge side="bottom" pageColor="#F8F0EE" />
    </section>
  );
};
