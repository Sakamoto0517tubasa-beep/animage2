"use client";

import { useEffect } from "react";

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdUnitProps = {
  slot: string;
  format?: string;
  className?: string;
};

// Google AdSense ディスプレイ広告ユニット。
// NEXT_PUBLIC_ADSENSE_CLIENT が未設定（審査前）の間は何も表示しない。
export default function AdUnit({ slot, format = "auto", className }: AdUnitProps) {
  useEffect(() => {
    if (!CLIENT) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // 広告ブロッカー等は無視
    }
  }, []);

  if (!CLIENT) return null;

  return (
    <div className={className} aria-label="広告">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
