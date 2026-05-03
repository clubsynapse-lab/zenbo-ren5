import { FEATURES } from "@/constants";

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-14">
          <span className="text-orange-500 text-sm font-bold tracking-widest uppercase">
            Why Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 leading-tight">
            全ぼ連が選ばれる
            <br />
            <span className="text-orange-500">5つの理由</span>
          </h2>
        </div>

        {/* フィーチャーリスト */}
        <div className="space-y-6">
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className="flex gap-6 bg-slate-50 rounded-3xl p-6 sm:p-8 hover:bg-orange-50 transition-colors duration-200"
            >
              {/* 番号 */}
              <div className="flex-shrink-0">
                <span className="text-4xl sm:text-5xl font-black text-orange-200 leading-none">
                  {feature.number}
                </span>
              </div>

              {/* コンテンツ */}
              <div>
                <span className="inline-block text-xs font-bold text-orange-500 bg-orange-100 px-3 py-1 rounded-full mb-2">
                  {feature.tag}
                </span>
                <h3 className="text-xl font-black text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
