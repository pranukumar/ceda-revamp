import { NAV } from "@/content/site";

export default function sitemap() {
  // NOTE: Deploy ke baad apna actual domain set kar dena
  const base = "https://ceda.gov.in";

  return NAV.map((n) => ({
    url: `${base}${n.href}`,
    lastModified: new Date(),
  }));
}