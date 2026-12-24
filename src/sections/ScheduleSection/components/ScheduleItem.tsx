import { Heart } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export type ScheduleItemProps = {
  icon: string;
  time: string;
  title: string;
  description: string;
  delay?: number;
};

// One row: drawing + time | heart on the line | title + description.
export const ScheduleItem = (props: ScheduleItemProps) => {
  return (
    <Reveal
      as="li"
      variant="fade"
      duration={0.8}
      delay={props.delay}
      className="relative grid min-h-[84px] grid-cols-2 items-center"
    >
      <div className="flex items-center justify-between gap-1.5 ps-3 pe-[18px] md:pe-7">
        <img src={props.icon} alt="" className="block h-auto w-[76px] shrink-0 md:w-28" />
        <span
          dir="auto"
          className="whitespace-nowrap text-[21px] leading-none tracking-[-0.02em] text-[#5B1523]/80 rtl:text-[21px] md:text-[32px]"
        >
          {props.time}
        </span>
      </div>
      <Heart
        size={11}
        strokeWidth={0}
        fill="#5B1523"
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      />
      <div className="ps-[18px] pe-5 text-start md:ps-7">
        <h3 className="mb-1 text-[15px] font-semibold uppercase leading-5 tracking-[0.13em] text-[#4A101D] rtl:text-lg rtl:leading-7 md:text-lg">
          {props.title}
        </h3>
        <p className="text-[15px] leading-[19px] text-[#5B1523]/85 rtl:text-[15px] rtl:leading-6 md:text-[17px] md:leading-6">
          {props.description}
        </p>
      </div>
    </Reveal>
  );
};
