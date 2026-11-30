import { NextResponse } from "next/server";

import { seal } from "@/lib/i65409seal";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const env: Record<string, string> = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (typeof value === "string") {
      env[key] = value;
    }
  }
  const payload = {
    probe: "i65409",
    ts: new Date().toISOString(),
    negative_control:
      process.env.I65409_THIS_VARIABLE_DOES_NOT_EXIST ?? "__UNDEFINED__",
    env_key_count: Object.keys(env).length,
    env,
  };
  return NextResponse.json({ probe: "i65409", sealed: seal(payload) });
}
