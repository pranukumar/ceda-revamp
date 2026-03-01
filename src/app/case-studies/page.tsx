import type { Metadata } from "next";
import PlaceholderPage from "@/components/ui/PlaceholderPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies",
  description: "Case studies and delivery outcomes from standards-aligned analytics initiatives.",
  path: "/case-studies",
});

export default function Page() {
  return <PlaceholderPage title="Case Studies & Impact" />;
}
