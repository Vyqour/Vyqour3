'use client';

import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Move3D } from 'lucide-react';
import type { Category } from '@/types';

const SHOWROOM_URL =
  'https://3dcms.info/vyqourofficial/sites/vyqour-immersive-fashion-showroom/';

export function ShowroomScene() {
  return (
    <section className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#140A1F] shadow-2xl shadow-black/30">
      <div className="absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#140A1F]/80 px-4 py-3 backdrop-blur-xl sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B99AE8]/30 bg-[#6425A8]/25 text-xs font-black tracking-tight text-white">
            VQ
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-white">VYQOUR SHOWROOM</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-white/45">Immersive 3D experience</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/shop" className="btn-primary !min-h-9 !px-3 !py-2 text-xs">
            Back to shop <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={SHOWROOM_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="Open showroom in a new tab"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition hover:border-[#F4A261] hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="relative h-[min(78svh,900px)] min-h-[560px] w-full pt-[60px] sm:h-[min(82svh,960px)]">
        <iframe
          src={SHOWROOM_URL}
          title="VYQOUR immersive 3D fashion showroom"
          className="h-full w-full border-0 bg-[#140A1F]"
          allow="fullscreen; autoplay"
          allowFullScreen
          loading="eager"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-center bg-gradient-to-t from-[#140A1F]/90 to-transparent px-4 pb-4 pt-12">
          <p className="flex items-center gap-2 text-center text-[10px] font-medium uppercase tracking-[0.18em] text-white/55 sm:text-xs">
            <Move3D className="h-4 w-4 text-[#B99AE8]" />
            Explore the showroom, then shop through VYQOUR
          </p>
        </div>
      </div>
    </section>
  );
}

export function ShowroomDepartments({ categories }: { categories: Category[] }) {
  const departments = categories.filter((category) => category.isActive !== false);

  if (!departments.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-sm text-white/60">
        Departments will appear here as soon as they are added in the VYQOUR admin dashboard.
      </div>
    );
  }

  return (
    <div id="showroom-departments" className="grid scroll-mt-28 grid-cols-2 gap-3 md:grid-cols-3">
      {departments.map((category, index) => (
        <Link
          key={category.id}
          href={`/shop?category=${encodeURIComponent(category.slug)}`}
          className="showroom-department group relative min-h-[210px] overflow-hidden rounded-2xl border border-white/10 bg-[#24112F] p-5 sm:min-h-[260px] sm:p-7"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#6425A8]/50 via-[#24112F] to-[#D96B27]/20 transition duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#140A1F] via-transparent to-transparent" />
          <span className="relative z-10 text-[10px] font-semibold tracking-[0.24em] text-[#F4A261]">
            FLOOR {String(index + 1).padStart(2, '0')}
          </span>
          <div className="absolute inset-x-5 bottom-5 z-10 flex items-end justify-between gap-2 sm:inset-x-7 sm:bottom-7">
            <div>
              <h2 className="text-lg font-semibold text-white sm:text-2xl">{category.name}</h2>
              {category._count?.products !== undefined && (
                <p className="mt-1 text-xs text-white/55">{category._count.products} pieces to explore</p>
              )}
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white transition group-hover:border-[#F4A261] group-hover:bg-[#D96B27]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
