'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Rotate3D, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const finishes = [
  { name: 'Obsidian', color: '#21182d', trim: '#B99AE8' },
  { name: 'Royal violet', color: '#48216a', trim: '#D9B9FF' },
  { name: 'Crimson', color: '#642033', trim: '#F4A261' },
];

function HeroGarment({ color, trim }: { color: string; trim: string }) {
  return (
    <div className="hero-garment-wrap" aria-label="Interactive 3D hoodie mockup">
      <div className="hero-garment-orbit hero-garment-orbit-one" />
      <div className="hero-garment-orbit hero-garment-orbit-two" />
      <div className="hero-garment-shadow" />
      <div className="hero-hoodie" style={{ '--hoodie-color': color, '--hoodie-trim': trim } as React.CSSProperties}>
        <div className="hero-hoodie-hood" />
        <div className="hero-hoodie-body">
          <div className="hero-hoodie-seam hero-hoodie-seam-left" />
          <div className="hero-hoodie-seam hero-hoodie-seam-right" />
          <div className="hero-hoodie-logo">VQ</div>
          <div className="hero-hoodie-pocket" />
          <div className="hero-hoodie-cord hero-hoodie-cord-left" />
          <div className="hero-hoodie-cord hero-hoodie-cord-right" />
        </div>
        <div className="hero-hoodie-sleeve hero-hoodie-sleeve-left" />
        <div className="hero-hoodie-sleeve hero-hoodie-sleeve-right" />
        <div className="hero-hoodie-cuff hero-hoodie-cuff-left" />
        <div className="hero-hoodie-cuff hero-hoodie-cuff-right" />
      </div>
      <div className="hero-stage-label"><span /> 3D PRODUCT PREVIEW</div>
      <div className="hero-stage-index">VQ / 026</div>
    </div>
  );
}

export function Hero() {
  const splineHeroUrl = process.env.NEXT_PUBLIC_VYQOUR_SPLINE_HERO_URL;
  const [finish, setFinish] = useState(finishes[0]);

  return (
    <section className="hero-immersive relative overflow-hidden">
      <div className="hero-ambient hero-ambient-purple" />
      <div className="hero-ambient hero-ambient-orange" />
      <div className="container-px relative grid min-h-[88vh] items-center gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4 lg:py-20">
        <div className="relative z-10 max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#F4A261]"
          >
            <span className="h-px w-8 bg-[#F4A261]" />
            Modern fashion · India
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7 }}
            className="hero-title text-5xl font-semibold leading-[0.92] tracking-[-0.065em] sm:text-6xl lg:text-7xl xl:text-[5.8rem]"
          >
            Wear Your
            <br />
            <span className="hero-title-metal">Identity.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-7 max-w-md text-sm leading-7 text-white/65 sm:text-base"
          >
            Pieces with presence. Built around your style, your confidence, and your story.
            Explore the next dimension of VYQOUR.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg">
              <Link href="/shop">Find Your Style <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/showroom">Enter 3D Showroom <Rotate3D className="h-4 w-4" /></Link>
            </Button>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-white/50">
            <span><strong className="mr-1.5 text-lg font-semibold text-white">240–450</strong> GSM fabrics</span>
            <span><strong className="mr-1.5 text-lg font-semibold text-white">₹499+</strong> Free shipping</span>
            <span><strong className="mr-1.5 text-lg font-semibold text-white">COD</strong> Available</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotateY: -8 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ delay: 0.12, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto w-full max-w-[610px]"
        >
          <div className="hero-product-glass relative overflow-hidden rounded-[2rem]">
            <div className="hero-product-grid" />
            {splineHeroUrl ? (
              <iframe src={splineHeroUrl} title="VYQOUR interactive 3D fashion model" className="hero-spline-embed" allow="autoplay; fullscreen" allowFullScreen loading="eager" />
            ) : (
              <HeroGarment color={finish.color} trim={finish.trim} />
            )}
            <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between p-5 sm:p-7">
              <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/80 backdrop-blur-xl">SS26 · Signature drop</span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-white/75">VYQOUR®</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#F4A261]">Customise the finish</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">Identity Heavy Hoodie</h2>
                <p className="mt-1 text-xs text-white/55">450 GSM · Sculpted 3D preview</p>
              </div>
              {!splineHeroUrl && <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/30 p-2 backdrop-blur-xl" aria-label="Choose hoodie colour">
                {finishes.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setFinish(item)}
                    aria-label={item.name}
                    aria-pressed={finish.name === item.name}
                    title={item.name}
                    className={`h-6 w-6 rounded-full border-2 transition ${finish.name === item.name ? 'scale-110 border-white shadow-[0_0_14px_rgba(255,255,255,.55)]' : 'border-white/25'}`}
                    style={{ backgroundColor: item.color }}
                  />
                ))}
                <span className="ml-1 hidden text-[9px] uppercase tracking-wider text-white/55 sm:inline"><Rotate3D className="mr-1 inline h-3 w-3" /> Rotate</span>
              </div>}
            </div>
          </div>
          <div className="hero-float-note absolute -left-4 top-[28%] z-30 hidden items-center gap-2 rounded-full border border-white/15 bg-[#1a0d27]/75 px-4 py-2 text-[10px] text-white/80 shadow-2xl backdrop-blur-xl sm:flex">
            <Sparkles className="h-3.5 w-3.5 text-[#F4A261]" /> Made to stand apart
          </div>
        </motion.div>
      </div>
    </section>
  );
}
