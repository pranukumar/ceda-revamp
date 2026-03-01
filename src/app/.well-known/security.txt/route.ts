import { NextResponse } from "next/server";

const SECURITY_TXT = `Contact: mailto:ceda-nicsi@nic.in
Expires: 2027-03-01T00:00:00.000Z
Preferred-Languages: en, hi
Canonical: https://ceda.gov.in/.well-known/security.txt
Policy: https://ceda.gov.in/privacy
Acknowledgments: https://ceda.gov.in/sitemap-page
`;

export function GET() {
  return new NextResponse(SECURITY_TXT, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
