import { NextResponse } from "next/server";

export async function GET() {
  const body = [
    "Contact: mailto:security@jurisai.consulting",
    "Expires: 2027-12-20T00:00:00.000Z",
    "Preferred-Languages: en",
    "Canonical: https://www.jurisai.consulting/.well-known/security.txt",
    "Policy: https://www.jurisai.consulting/disclaimer",
    "",
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
