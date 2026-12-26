import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "Animeji（アニメージ）へのお問い合わせ・聖地情報の修正依頼・掲載に関するご連絡はこちらから。",
};

const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-24">
      <h1 className="text-2xl font-bold text-gray-900">お問い合わせ</h1>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-gray-700">
        <p>
          Animeji（アニメージ）に関するご質問・ご要望、聖地情報の修正依頼、権利・掲載に関するご連絡は、
          以下の内容を添えてご連絡ください。
        </p>

        <ul className="list-disc space-y-1.5 pl-5">
          <li>お問い合わせの種類（情報の誤り／削除依頼／掲載について／その他）</li>
          <li>対象の聖地・ページ（分かる範囲で）</li>
          <li>具体的な内容</li>
        </ul>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold text-gray-500">メールでのお問い合わせ</p>
          {CONTACT_EMAIL ? (
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block text-lg font-bold text-[#E53935]">
              {CONTACT_EMAIL}
            </a>
          ) : (
            <p className="mt-1 text-sm text-gray-400">現在、お問い合わせ窓口を準備中です。</p>
          )}
        </div>

        <p className="text-xs text-gray-400">
          ※ 権利者の方で、作品・聖地情報の掲載についてご相談がある場合も、上記よりご連絡ください。可能な範囲で速やかに対応いたします。
        </p>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold text-[#E53935]">← ホームに戻る</Link>
      </div>
    </main>
  );
}
