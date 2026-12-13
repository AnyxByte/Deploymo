import Icon from "@/components/ui/Icon";
import { waHref } from "@/data/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={waHref("Hi Deploymo, I need event staff.")}
      aria-label="Chat with Deploymo on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex size-[60px] items-center justify-center rounded-full bg-wa text-white shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:bg-wa-dark hover:text-white"
    >
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
