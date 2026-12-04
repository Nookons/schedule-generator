import { NextResponse } from "next/server";

// Не кэшируем: commit должен отражать текущий деплой, а не сборку прошлой версии.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    status: "ok",
    commit: process.env.VERCEL_GIT_COMMIT_SHA ?? "unknown",
  });
}
