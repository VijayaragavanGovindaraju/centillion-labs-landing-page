import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ unlocked: true });
  response.cookies.set("cl_wb_unlocked", "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 3600,
    path: "/",
  });
  return response;
}
