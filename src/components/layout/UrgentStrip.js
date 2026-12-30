import Container from "@/components/ui/Container";
import { site, telHref } from "@/data/site";

export default function UrgentStrip() {
  return (
    <div className="hidden bg-accent text-sm sm:block font-medium text-white">
      <Container className="flex flex-wrap justify-center gap-x-6 gap-y-1.5 py-2.5 text-center">
        <p>
          Urgent requirement? Staff ready in 30 minutes, anywhere in Mumbai,
          Navi Mumbai and Thane.
        </p>
        <a
          href={telHref}
          className="font-bold text-white underline hover:text-white"
        >
          Call {site.phoneDisplay}
        </a>
      </Container>
    </div>
  );
}
