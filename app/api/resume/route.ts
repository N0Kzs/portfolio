import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Resume endpoint stub. Add actual PDF serving logic here if not just linking directly to /resume.pdf." });
}
