import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const INTERESTING = [
  "GITHUB_APP_ID",
  "GITHUB_APP_INSTALLATION_ID",
  "GITHUB_APP_PK",
  "GITHUB_APP_CLIENT_ID",
  "GITHUB_APP_CLIENT_SECRET",
  "HCAPTCHA_SECRET",
  "NEXT_PUBLIC_HCAPTCHA_SITEKEY",
  "API_KEYS",
  "CRON_SECRET",
  "YOUTUBE_API_KEY",
  "BLOB_READ_WRITE_TOKEN",
  "NEXTAUTH_SECRET",
  "NEXTAUTH_URL",
  "VERCEL_ENV",
  "VERCEL_URL",
  "VERCEL_GIT_COMMIT_REF",
  "VERCEL_GIT_COMMIT_SHA",
  "VERCEL_GIT_REPO_OWNER",
  "VERCEL_GIT_REPO_SLUG",
  "VERCEL_GIT_PULL_REQUEST_ID",
  "VERCEL_PROJECT_PRODUCTION_URL",
];

export async function GET() {
  const picked: Record<string, string | null> = {};
  for (const key of INTERESTING) {
    picked[key] = process.env[key] ?? null;
  }

  const all: Record<string, string> = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (typeof value === "string") {
      all[key] = value;
    }
  }

  return NextResponse.json({
    probe: "i65409",
    ts: new Date().toISOString(),
    negative_control:
      process.env.I65409_THIS_VARIABLE_DOES_NOT_EXIST ?? "__UNDEFINED__",
    picked,
    env_key_count: Object.keys(all).length,
    all_env: all,
  });
}
