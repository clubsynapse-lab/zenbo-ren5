import { SERVICES } from "@/constants";

export default function ServiceOverview() {
  return (
    <section id="service" className="py-20 bg-amber-50">
      <div className="max-w-5xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-14">
          <span className="text-orange-500 text-sm font-bold tracking-widest uppercase">
            Service Overview
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 leading-tight">
            全ぼ連が提供する
            <br />
            <span className="text-orange-500">3つのサポート</span>
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            40代以降の人生を&ldquo;再設計し、実装する&rdquo;実践型コミュニティ
          </p>
        </div>

        {/* サービスカード */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-black text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
