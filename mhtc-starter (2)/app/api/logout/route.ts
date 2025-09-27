import { NextResponse } from "next/server";
import { cookies } from "next/headers";
const AUTH_COOKIE = process.env.AUTH_COOKIE_NAME || "mhtc_auth";
export async function POST() {
  cookies().delete(AUTH_COOKIE);
  return NextResponse.json({ ok: true });
}
