export type CountdownItemProps = {
  value: string;
  label: string;
};

export const CountdownItem = (props: CountdownItemProps) => {
  return (
    <div className="text-center">
      <span className="block text-[12.5cqw] leading-none tabular-nums [-webkit-text-stroke:0.35px_currentColor]">
        {props.value}
      </span>
      <span className="block text-[3.2cqw] leading-none uppercase mt-[2.6cqw] rtl:text-[4.6cqw]">
        {props.label}
      </span>
    </div>
  );
};
