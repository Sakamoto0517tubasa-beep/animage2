import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-gray-100 px-4 py-6 text-center">
      <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-gray-500">
        <Link href="/privacy" className="hover:text-gray-700">プライバシーポリシー</Link>
        <Link href="/contact" className="hover:text-gray-700">お問い合わせ</Link>
      </nav>
      <p className="mt-3 text-[11px] text-gray-400">© Animeji</p>
    </footer>
  );
}
