import { type NextRequest, NextResponse } from "next/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

// 許可する通報理由（不正値を弾く）
const REASONS = ["residents", "private", "manner", "wrong", "danger", "other"];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      spot_id?: string;
      reason?: string;
      detail?: string;
    };

    const spot_id = body.spot_id?.trim();
    const reason = body.reason?.trim();

    if (!spot_id || !reason || !REASONS.includes(reason)) {
      return NextResponse.json({ error: "invalid" }, { status: 400 });
    }

    const detail = body.detail?.trim().slice(0, 1000) || null;

    const supabase = createAdminSupabaseClient();
    // reports テーブルは型定義（types/supabase.ts）に未登録のため any キャスト
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.from("reports") as any).insert({
      spot_id,
      reason,
      detail,
    });

    if (error) {
      console.error("report insert error:", error.message);
      return NextResponse.json({ error: "failed" }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("report route error:", e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
