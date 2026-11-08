"use client";

import { useState } from "react";
import { TriangleAlert, X, CheckCircle2 } from "lucide-react";
import { useT } from "@/components/i18n/LanguageProvider";

const REASONS = ["residents", "private", "manner", "wrong", "danger", "other"] as const;

export default function ReportDialog({ spotId }: { spotId: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string | null>(null);
  const [detail, setDetail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState(false);

  function close() {
    setOpen(false);
    // 閉じたら状態リセット（完了表示も戻す）
    setTimeout(() => { setReason(null); setDetail(""); setDone(false); setErr(false); }, 200);
  }

  async function submit() {
    if (!reason) { setErr(true); return; }
    setSubmitting(true);
    setErr(false);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spot_id: spotId, reason, detail: detail.trim() || undefined }),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setErr(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* トリガー（控えめ） */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-gray-400 hover:text-gray-600"
      >
        <TriangleAlert className="size-3.5" />
        {t("report.trigger")}
      </button>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/40" onClick={close} />
          <div className="relative z-10 w-full max-w-md max-h-[88dvh] overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl">
            {done ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <CheckCircle2 className="size-12 text-green-500" />
                <p className="text-sm font-medium leading-relaxed text-gray-700">{t("report.done")}</p>
                <button onClick={close} className="mt-2 rounded-xl bg-gray-100 px-6 py-2.5 text-sm font-bold text-gray-700">
                  OK
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between">
                  <h3 className="flex items-center gap-2 text-base font-bold text-gray-900">
                    <TriangleAlert className="size-5 text-[#E53935]" />
                    {t("report.title")}
                  </h3>
                  <button onClick={close} aria-label="close" className="rounded-full p-1 text-gray-400 hover:bg-gray-100">
                    <X className="size-5" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-gray-500">{t("report.intro")}</p>

                {/* 理由 */}
                <p className="mt-4 mb-2 text-xs font-bold text-gray-700">{t("report.reasonLabel")}</p>
                <div className="space-y-2">
                  {REASONS.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => { setReason(r); setErr(false); }}
                      className={`flex w-full items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors ${
                        reason === r
                          ? "border-[#E53935] bg-[#E53935]/5 font-semibold text-[#E53935]"
                          : "border-gray-200 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className={`flex size-4 shrink-0 items-center justify-center rounded-full border-2 ${reason === r ? "border-[#E53935]" : "border-gray-300"}`}>
                        {reason === r && <span className="size-2 rounded-full bg-[#E53935]" />}
                      </span>
                      {t(`report.r.${r}`)}
                    </button>
                  ))}
                </div>

                {/* 詳細 */}
                <p className="mt-4 mb-1.5 text-xs font-bold text-gray-700">{t("report.detail")}</p>
                <textarea
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder={t("report.detailPh")}
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#E53935] focus:bg-white focus:outline-none"
                />

                {err && (
                  <p className="mt-2 text-xs font-semibold text-[#E53935]">{t("report.selectReason")}</p>
                )}

                <div className="mt-4 flex gap-2.5">
                  <button
                    onClick={close}
                    className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-bold text-gray-600"
                  >
                    {t("report.cancel")}
                  </button>
                  <button
                    onClick={submit}
                    disabled={submitting}
                    className="flex-1 rounded-xl bg-[#E53935] py-3 text-sm font-bold text-white hover:bg-[#D32F2F] disabled:opacity-60"
                  >
                    {submitting ? t("report.submitting") : t("report.submit")}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
