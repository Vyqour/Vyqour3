'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Move3D } from 'lucide-react';

const FashionStage = dynamic(() => import('@/components/experience/fashion-stage'), {
  ssr: false,
  loading: () => <div className="fashion-stage-loading">Preparing the VYQOUR world…</div>,
});

export function Hero() {
  return (
    <section className="immersive-hero relative isolate overflow-hidden">
      <div className="immersive-hero-grid" aria-hidden="true" />
      <div className="immersive-hero-glow immersive-hero-glow--purple" aria-hidden="true" />
      <div className="immersive-hero-glow immersive-hero-glow--orange" aria-hidden="true" />
      <div className="container-px relative z-10 grid min-h-[calc(100svh-5rem)] items-center gap-8 py-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-2 lg:py-16">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B99AE8]/25 bg-[#32104F]/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D8C4F2] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D96B27] shadow-[0_0_14px_#D96B27]" />
            Modern fashion · Made in India
          </p>
          <h1 className="max-w-[12ch] text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[5.6rem]">
            Wear your
            <span className="block bg-gradient-to-r from-[#B99AE8] via-white to-[#D96B27] bg-clip-text pb-2 text-transparent">identity.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/65 sm:text-lg">
            More than what you wear. A world built around your style, your energy and your story.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">
              Find your style <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/experience" className="btn-secondary">
              <Move3D className="h-4 w-4" /> Enter 3D world
            </Link>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/10 pt-6 text-xs text-white/50">
            <span><strong className="mb-1 block text-lg font-medium text-white">240–450</strong> GSM fabrics</span>
            <span><strong className="mb-1 block text-lg font-medium text-white">₹499+</strong> Free shipping threshold</span>
            <span><strong className="mb-1 block text-lg font-medium text-white">COD</strong> Available</span>
          </div>
        </div>
        <div className="relative min-h-[420px] sm:min-h-[540px] lg:min-h-[680px]">
          <FashionStage />
          <div className="pointer-events-none absolute bottom-5 left-5 hidden items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-white/40 sm:flex">
            <ArrowDown className="h-3 w-3" /> Scroll to explore
          </div>
          <div className="pointer-events-none absolute right-2 top-10 rounded-full border border-white/10 bg-[#140A1F]/45 px-4 py-2 text-[9px] uppercase tracking-[0.25em] text-[#B99AE8] backdrop-blur">
            VYQOUR / 001
          </div>
        </div>
      </div>
    </section>
  );
}
