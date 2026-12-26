import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "Animeji（アニメージ）のプライバシーポリシー。取得する情報、Cookie・広告配信、アクセス解析、外部サービスの利用について記載しています。",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-8 pb-24">
      <h1 className="text-2xl font-bold text-gray-900">プライバシーポリシー</h1>
      <p className="mt-2 text-xs text-gray-400">最終更新日：2026年12月26日</p>

      <div className="mt-6 space-y-7 text-sm leading-relaxed text-gray-700">
        <section>
          <p>
            Animeji（以下「当サイト」）は、アニメ聖地巡礼のための情報サービスです。
            当サイトは、利用者のプライバシーを尊重し、個人情報を適切に取り扱います。
            本ポリシーは、当サイトが取得する情報とその取り扱いについて定めるものです。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">1. 取得する情報</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>レビュー・口コミ・通報など、利用者が任意で投稿した内容（ニックネーム・本文・評価など）</li>
            <li>アクセス状況に関する情報（ブラウザの種類、閲覧ページ、滞在時間など）</li>
            <li>お気に入り・訪問済み・表示言語などの設定（利用者の端末内＝localStorageに保存され、当サイトのサーバーには送信されません）</li>
          </ul>
          <p className="mt-2">当サイトは、会員登録なしでも利用でき、氏名・住所・電話番号などの個人を特定する情報の入力を必須としていません。</p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">2. 広告配信について（Google AdSense）</h2>
          <p>
            当サイトは、第三者配信の広告サービス「Google AdSense」を利用する場合があります。
            Google などの第三者配信事業者は、Cookie を使用して、利用者の過去の当サイトや他サイトへのアクセス情報に基づいて広告を配信します。
          </p>
          <p className="mt-2">
            利用者は、広告設定（
            <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-[#E53935] underline">
              https://www.google.com/settings/ads
            </a>
            ）でパーソナライズ広告を無効にできます。また、
            <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-[#E53935] underline">
              www.aboutads.info
            </a>
            から第三者配信事業者の Cookie を無効にできます。
          </p>
          <p className="mt-2">
            Google による広告での Cookie の使用については、
            <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-[#E53935] underline">
              Google のポリシーと規約
            </a>
            をご確認ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">3. アクセス解析について</h2>
          <p>
            当サイトは、サービス改善のため Google Analytics および Vercel Analytics を利用しています。
            これらはトラフィックデータ収集のために Cookie 等を使用しますが、データは匿名で収集され、個人を特定するものではありません。
            Google Analytics の利用規約・ポリシーは
            <a href="https://marketingplatform.google.com/about/analytics/terms/jp/" target="_blank" rel="noopener noreferrer" className="text-[#E53935] underline">
              こちら
            </a>
            をご確認ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">4. 利用する外部サービス</h2>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>地図・写真の表示：Google Maps / Google Places / Google ストリートビュー</li>
            <li>データ保存：Supabase（レビュー・通報等の保存）</li>
            <li>ホスティング：Vercel</li>
          </ul>
          <p className="mt-2">各サービスの情報の取り扱いは、それぞれの提供事業者のプライバシーポリシーに従います。</p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">5. 個人情報の第三者提供</h2>
          <p>当サイトは、法令に基づく場合を除き、取得した情報を第三者に提供することはありません。</p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">6. 免責事項</h2>
          <p>
            当サイトに掲載する聖地情報・位置情報・混雑情報等は正確性を保証するものではありません。
            聖地巡礼にあたっては現地のルール・マナーを守り、私有地や立入禁止区域には立ち入らないでください。
            当サイトの利用によって生じたいかなる損害についても、当サイトは責任を負いかねます。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">7. お問い合わせ</h2>
          <p>
            本ポリシーに関するお問い合わせは、
            <Link href="/contact" className="text-[#E53935] underline">お問い合わせページ</Link>
            よりご連絡ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-base font-bold text-gray-900">8. 改定</h2>
          <p>当サイトは、必要に応じて本ポリシーを改定することがあります。改定後の内容は当ページに掲載した時点で効力を生じます。</p>
        </section>
      </div>

      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold text-[#E53935]">← ホームに戻る</Link>
      </div>
    </main>
  );
}
