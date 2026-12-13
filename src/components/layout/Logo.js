import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function Logo() {
  return (
    <Link href="/" aria-label="Deploymo home" className="flex items-center gap-2.5 text-white no-underline hover:text-white">
      <span className="flex size-[30px] items-center justify-center rounded-lg bg-[#f97316] sm:size-[34px]">
        <Icon name="logo" size={20} stroke="#0B0F19" width={2.5} />
      </span>
      <span className="font-display text-[17px] font-bold tracking-[0.04em] sm:text-[22px]">DEPLOYMO</span>
    </Link>
  );
}
