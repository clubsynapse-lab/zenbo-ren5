import { SITE_NAME } from "@/constants";

export default function Footer() {
  return (
    <footer className="bg-black text-slate-400 text-center py-8 px-6">
      <p className="text-sm">&copy; {SITE_NAME}</p>
      {/* 必要に応じてプライバシーポリシー・利用規約リンクを追加 */}
    </footer>
  );
}
