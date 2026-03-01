export default function robots() {
  // NOTE: Deploy ke baad apna actual domain set kar dena
  const base = "https://ceda.gov.in";

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${base}/sitemap.xml`,
  };
}