'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-editorial relative isolate overflow-hidden">
      <div className="hero-editorial-glow" aria-hidden="true" />
      <div className="container-px relative grid min-h-[min(790px,calc(100svh-5rem))] items-center gap-8 py-16 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div className="hero-copy relative z-20 max-w-3xl">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.34em] text-white/90 sm:text-xs"
          >
            <span className="h-px w-9 bg-white" />
            VYQOUR / THE NEW EXPRESSION
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.12, duration: 0.7 }}
            className="max-w-[850px] text-[clamp(3.7rem,9vw,8.7rem)] font-black uppercase leading-[0.82] tracking-[-0.085em]"
          >
            <span className="block text-[#24102F]">WEAR YOUR</span>
            <span className="hero-identity block">IDENTITY.</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.28, duration: 0.65 }}
            className="mt-8 max-w-lg text-sm font-medium uppercase leading-7 tracking-[0.12em] text-white/95 sm:text-base sm:leading-8"
          >
            VYQOUR IS MORE THAN WHAT YOU WEAR. IT IS YOUR ATTITUDE, YOUR
            ENERGY, AND YOUR WAY OF BEING SEEN. FIND YOUR FIT. MAKE IT YOURS.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.42, duration: 0.65 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button asChild size="lg" className="hero-cta">
              <Link href="/shop">
                EXPLORE THE COLLECTION <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="hero-cta-secondary">
              <Link href="/collections">DISCOVER VYQOUR</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: reduceMotion ? 0 : 0.65, duration: 0.7 }}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 sm:text-xs"
          >
            <span>BUILT FOR EXPRESSION</span>
            <span className="hidden h-4 w-px bg-white/50 sm:block" />
            <span>MADE TO STAND OUT</span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 150, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ delay: reduceMotion ? 0 : 0.18, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="hero-model-wrap pointer-events-none relative z-10 mx-auto h-[390px] w-full max-w-[620px] sm:h-[540px] lg:absolute lg:bottom-0 lg:right-[-2%] lg:top-0 lg:my-auto lg:h-[94%] lg:w-[55%] lg:max-w-[850px]"
        >
          <div
            className="hero-model-image absolute inset-0"
            role="img"
            aria-label="Editorial streetwear model wearing a contemporary outfit"
          />
          <div className="hero-model-word absolute bottom-5 right-0 hidden text-right text-[clamp(4rem,10vw,9rem)] font-black uppercase leading-none tracking-[-0.1em] text-white/15 lg:block">
            VQ.
          </div>
        </motion.div>
      </div>
      <div className="hero-bottom-line" aria-hidden="true" />
    </section>
  );
}
