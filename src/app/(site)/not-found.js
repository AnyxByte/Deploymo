import NotFoundContent from "@/components/layout/NotFoundContent";

export const metadata = {
  title: { absolute: "Page not found | Deploymo" },
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return <NotFoundContent />;
}
