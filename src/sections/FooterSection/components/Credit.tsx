import { useLanguage } from "@/i18n";
export const Credit = () => {
  const { t } = useLanguage();
  return (
    <div className="bg-[#FDF8F7] box-border caret-transparent outline-[3px] text-center border-[#180418]/10 py-4 border-t border-solid">
      <p className="text-[#180418] text-xs font-medium box-border caret-transparent leading-4 outline-[3px]">
        {t("credit.madeBy")}{" "}
        <a
          href="https://invitations.digitivaa.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-black text-[#1F0720] box-border caret-transparent outline-[3px] underline hover:text-[#180418]"
        >
          Digitiva
        </a>
      </p>
    </div>
  );
};
