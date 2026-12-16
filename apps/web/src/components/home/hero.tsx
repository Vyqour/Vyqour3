'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const finishes = [
  { name: 'Obsidian', color: '#21182d', trim: '#B99AE8' },
  { name: 'Royal violet', color: '#48216a', trim: '#D9B9FF' },
  { name: 'Crimson', color: '#642033', trim: '#F4A261' },
];

export function Hero() {
  const [finish, setFinish] = useState(finishes[0]);

  return (
    <section className="hero-editorial relative overflow-hidden">
      <div className="container-px relative grid min-h-[76vh] items-center gap-10 py-14 lg:grid-cols-[1fr_1fr] lg:py-20">
        <div className="relative z-10 max-w-xl">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#F4A261]">
            <span className="h-px w-8 bg-[#F4A261]" /> The VYQOUR edit · Season 2026
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="text-5xl font-semibold leading-[0.94] tracking-[-0.065em] text-white sm:text-6xl lg:text-7xl xl:text-[5.8rem]">
            Own Your<br /><span className="hero-title-metal">Presence.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }} className="mt-7 max-w-md text-sm leading-7 text-white/70 sm:text-base">
            Not made to blend in. Explore elevated everyday essentials, expressive colour, and statement pieces designed to move with your own point of view.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }} className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/shop">Explore the Collection <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild variant="secondary" size="lg"><Link href="/shop?newArrival=true">Discover the Latest Drop</Link></Button>
          </motion.div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-white/55">
            <span><strong className="mr-1.5 text-lg font-semibold text-white">240–450</strong> GSM fabrics</span>
            <span><strong className="mr-1.5 text-lg font-semibold text-white">FREE</strong> Shipping on qualifying orders</span>
            <span><strong className="mr-1.5 text-lg font-semibold text-white">COD</strong> Available</span>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.75 }} className="relative mx-auto w-full max-w-[610px]">
          <div className="hero-editorial-card glass relative overflow-hidden rounded-[2rem] p-5 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/80">SS26 · Signature drop</span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-white/75">VYQOUR®</span>
            </div>
            <div className="editorial-artwork my-8 flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl"
              style={{ '--finish-color': finish.color, '--finish-trim': finish.trim } as React.CSSProperties}>
              <div className="editorial-artwork-copy">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.35em] text-white/65">The signature edit</span>
                <span className="mt-2 block text-[clamp(4rem,10vw,8rem)] font-black leading-none tracking-[-0.12em] text-white">VQ<span className="text-[#F4A261]">.</span></span>
                <span className="mt-3 block text-xs uppercase tracking-[0.25em] text-white/75">Designed to be remembered</span>
              </div>
              <div className="editorial-shape editorial-shape-one" />
              <div className="editorial-shape editorial-shape-two" />
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#F4A261]">Signature colour story</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">The Signature Collection</h2>
                <p className="mt-1 text-xs text-white/55">Distinctive essentials · Effortless expression</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/20 p-2" aria-label="Choose collection colour">
                {finishes.map((item) => (
                  <button key={item.name} type="button" onClick={() => setFinish(item)}
                    aria-label={item.name} aria-pressed={finish.name === item.name} title={item.name}
                    className={`h-6 w-6 rounded-full border-2 transition ${finish.name === item.name ? 'scale-110 border-white shadow-[0_0_14px_rgba(255,255,255,.55)]' : 'border-white/25'}`}
                    style={{ backgroundColor: item.color }} />
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -left-3 top-[24%] hidden items-center gap-2 rounded-full border border-white/15 bg-[#1a0d27]/85 px-4 py-2 text-[10px] text-white/80 shadow-xl backdrop-blur-xl sm:flex">
            <Sparkles className="h-3.5 w-3.5 text-[#F4A261]" /> VYQOUR signature palette
          </div>
        </motion.div>
      </div>
    </section>
  );
}
