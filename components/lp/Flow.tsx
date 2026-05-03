import { FLOW_STEPS } from "@/constants";

export default function Flow() {
  return (
    <section className="py-20 bg-gradient-to-br from-orange-500 to-amber-400">
      <div className="max-w-3xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-14">
          <span className="text-white/70 text-sm font-bold tracking-widest uppercase">
            How to Join
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 leading-tight">
            入会までの流れ
          </h2>
        </div>

        {/* ステップ */}
        <div className="space-y-6">
          {FLOW_STEPS.map((step, index) => (
            <div key={index} className="flex gap-5">
              {/* ステップ番号 + 縦線 */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-white text-orange-500 font-black text-lg flex items-center justify-center flex-shrink-0 shadow-md">
                  {step.step}
                </div>
                {index < FLOW_STEPS.length - 1 && (
                  <div className="w-0.5 flex-1 bg-white/40 mt-2" />
                )}
              </div>

              {/* コンテンツ */}
              <div className="pb-8">
                <h3 className="text-lg font-black text-white mb-2">{step.title}</h3>
                <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                  {step.description}
                </p>
                {step.link && (
                  <a
                    href={step.link.href}
                    className="inline-block mt-3 text-white underline underline-offset-4 text-sm font-bold hover:text-white/70 transition-colors"
                  >
                    {step.link.label}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
