import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Capacity Building",
  description: `${SITE.title} — Training and capability building`,
};

export default function Page() {
  return <PlaceholderPage title="Capacity Building" />;
}