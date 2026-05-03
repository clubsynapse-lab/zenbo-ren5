import { CTA_SECTION } from "@/constants";

export default function CTA() {
  return (
    <section id="cta" className="py-20 bg-slate-900 text-white">
      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* 見出し */}
        <h2 className="text-3xl sm:text-4xl font-black mb-4 leading-tight">
          {CTA_SECTION.headline}
        </h2>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-10 whitespace-pre-line">
          {CTA_SECTION.subtext}
        </p>

        {/* ボタン群 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {CTA_SECTION.buttons.map((btn, index) =>
            btn.primary ? (
              <a
                key={index}
                href={btn.href}
                className="bg-orange-500 hover:bg-orange-400 text-white font-black text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200"
              >
                {btn.label}
              </a>
            ) : (
              <a
                key={index}
                href={btn.href}
                className="bg-transparent border-2 border-slate-500 hover:border-white text-slate-300 hover:text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-200"
              >
                {btn.label}
              </a>
            )
          )}
        </div>

        {/* 補足 */}
        <p className="text-slate-500 text-sm mt-8">
          ※ 無料相談は完全無料・勧誘なし。まず話してみるだけでOKです。
        </p>
      </div>
    </section>
  );
}
