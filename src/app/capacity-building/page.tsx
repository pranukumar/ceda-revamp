import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Capacity Building",
  description: "Training, enablement, and capability-building initiatives for analytics adoption.",
  path: "/capacity-building",
});

export default function Page() {
  return <PlaceholderPage title="Capacity Building" />;
}
