import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
const AUTH_COOKIE = process.env.AUTH_COOKIE_NAME || "mhtc_auth";
export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const next = url.searchParams.get("next") || "/patient";
  cookies().set(AUTH_COOKIE, "true", { httpOnly: true, secure: true, sameSite: "lax", path: "/" });
  return NextResponse.redirect(new URL(next, req.url));
}
