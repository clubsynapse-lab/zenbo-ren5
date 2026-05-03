"use client";

import Image from "next/image";
import { HERO } from "@/constants";

export default function Hero() {
  return (
    <section className="relative bg-slate-900">
      {/* キービジュアル画像 */}
      <div className="relative w-full">
        <Image
          src="/hero.png"
          alt="人生楽しんだ者勝ち！全ぼ連 — おひとり様だからこそできる自分らしい生き方を実現する"
          width={1080}
          height={1527}
          className="w-full h-auto"
          priority
        />
      </div>

      {/* CTAボタンエリア */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800 px-6 py-12 text-center">
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto">
          <a
            href={HERO.ctaPrimary.href}
            className="bg-orange-500 hover:bg-orange-400 text-white font-black text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200"
          >
            {HERO.ctaPrimary.label}
          </a>
          <a
            href={HERO.ctaSecondary.href}
            className="bg-transparent text-white font-bold text-lg px-8 py-4 rounded-full border-2 border-white/50 hover:border-white hover:bg-white/10 transition-all duration-200"
          >
            {HERO.ctaSecondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
