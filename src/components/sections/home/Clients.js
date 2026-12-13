import Image from "next/image";
import Container from "@/components/ui/Container";
import { clients } from "@/data/clients";

function Brand({ client, decorative = false }) {
  if (!client.logo) {
    return <span className="whitespace-nowrap font-display text-[19px] font-bold text-[#374151] sm:text-[22px]">{client.name}</span>;
  }
  return (
    <Image
      src={client.logo}
      alt={decorative ? "" : `${client.name} logo`}
      width={client.width}
      height={client.height}
      className="h-10 w-auto max-w-none object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
    />
  );
}

const listClasses =
  "flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 " +
  "motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-9 motion-reduce:gap-y-4 motion-reduce:px-6";

export default function Clients() {
  return (
    <section aria-labelledby="clients-title" className="overflow-hidden border-b border-line bg-grey py-7 sm:py-9">
      <Container>
        <h2 id="clients-title" className="mb-6 text-center text-[13px] font-bold uppercase tracking-[0.1em] text-muted">
          Brands we&apos;ve staffed for
        </h2>
      </Container>

      {/* Scrolling strip: pauses on hover, stops for "reduce motion" users */}
      <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
          {/* Real list: read by Google and screen readers */}
          <ul className={listClasses}>
            {clients.map((c) => (
              <li key={c.name}><Brand client={c} /></li>
            ))}
          </ul>
          {/* Copy for a seamless loop: hidden from Google and screen readers */}
          <ul aria-hidden="true" className={`${listClasses} motion-reduce:hidden`}>
            {clients.map((c) => (
              <li key={`dup-${c.name}`}><Brand client={c} decorative /></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
