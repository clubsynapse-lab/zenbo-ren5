import { PROBLEMS } from "@/constants";

export default function Problem() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-14">
          <span className="text-orange-400 text-sm font-bold tracking-widest uppercase">
            あなたも感じていませんか？
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 leading-tight">
            40代・50代のおひとり様が
            <br />
            抱える<span className="text-orange-400">リアルな悩み</span>
          </h2>
        </div>

        {/* 悩みグリッド */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PROBLEMS.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 bg-slate-800 rounded-2xl p-5 hover:bg-slate-700 transition-colors duration-200"
            >
              <span className="text-2xl flex-shrink-0">{item.icon}</span>
              <p className="text-base sm:text-lg text-slate-100 leading-snug">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ブリッジコピー */}
        <div className="mt-14 text-center">
          <p className="text-slate-300 text-lg leading-relaxed">
            その悩み、一人で抱え込まなくていい。
          </p>
          <p className="text-white text-xl font-bold mt-2">
            <span className="text-orange-400">全ぼ連</span>は、そんなあなたのための場所です。
          </p>
        </div>
      </div>
    </section>
  );
}
