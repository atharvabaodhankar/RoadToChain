import { NextResponse } from "next/server";
import { getRedis } from "@/lib/redis";

export async function GET() {
  try {
    const redis = getRedis();
    const [totals, upMap, downMap, recentIssuesRaw] = await Promise.all([
      redis.hgetall<Record<string, string | number>>("lesson:feedback:totals"),
      redis.hgetall<Record<string, string | number>>("lesson:feedback:up"),
      redis.hgetall<Record<string, string | number>>("lesson:feedback:down"),
      redis.lrange<string>("lesson:feedback:recent_issues", 0, 29),
    ]);

    const lessonKeys = new Set([
      ...Object.keys(upMap || {}),
      ...Object.keys(downMap || {}),
    ]);

    const hotspots = Array.from(lessonKeys)
      .map((lessonKey) => {
        const up = Number(upMap?.[lessonKey] || 0);
        const down = Number(downMap?.[lessonKey] || 0);
        const total = up + down;
        return {
          lessonKey,
          up,
          down,
          total,
          confusionRate: total > 0 ? Math.round((down / total) * 100) : 0,
        };
      })
      .sort((a, b) => b.down - a.down || b.confusionRate - a.confusionRate);

    const recentIssues = (recentIssuesRaw || [])
      .map((item) => {
        try {
          return typeof item === "string" ? JSON.parse(item) : item;
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    return NextResponse.json({
      totals: {
        up: Number(totals?.up || 0),
        down: Number(totals?.down || 0),
      },
      hotspots,
      recentIssues,
    });
  } catch (err) {
    console.error("[api/admin/feedback-stats] Error:", err);
    return NextResponse.json(
      { totals: { up: 0, down: 0 }, hotspots: [], recentIssues: [] },
      { status: 200 }
    );
  }
}
