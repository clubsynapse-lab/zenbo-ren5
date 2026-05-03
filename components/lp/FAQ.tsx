"use client";

import { useState } from "react";
import { FAQS } from "@/constants";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-200 last:border-none">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 hover:text-orange-500 transition-colors duration-200"
      >
        <span className="font-bold text-base sm:text-lg text-slate-900">{question}</span>
        <span className="flex-shrink-0 text-orange-500 text-xl font-bold">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="pb-5">
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        {/* セクションヘッダー */}
        <div className="text-center mb-12">
          <span className="text-orange-500 text-sm font-bold tracking-widest uppercase">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3">
            よくある質問
          </h2>
        </div>

        {/* アコーディオン */}
        <div className="bg-white rounded-3xl shadow-md px-6 sm:px-10">
          {FAQS.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
