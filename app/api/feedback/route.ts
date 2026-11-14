import { NextRequest, NextResponse } from "next/server";
import { getRedis } from "@/lib/redis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { trackSlug, moduleSlug, lessonSlug, type, issues } = body;

    if (!trackSlug || !moduleSlug || !lessonSlug || !["up", "down"].includes(type)) {
      return NextResponse.json(
        { error: "Invalid feedback payload" },
        { status: 400 }
      );
    }

    const redis = getRedis();
    const key = `${trackSlug}/${moduleSlug}/${lessonSlug}`;

    await redis.hincrby("lesson:feedback:totals", type, 1);
    await redis.hincrby(`lesson:feedback:${type}`, key, 1);

    if (type === "down" && typeof issues === "string" && issues.trim()) {
      const entry = JSON.stringify({
        lessonKey: key,
        issues: issues.trim().slice(0, 400),
        timestamp: Date.now(),
      });
      await redis.lpush("lesson:feedback:recent_issues", entry);
      await redis.ltrim("lesson:feedback:recent_issues", 0, 49);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/feedback] Error:", err);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
