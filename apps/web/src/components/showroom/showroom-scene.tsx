'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Move3D, Sparkles } from 'lucide-react';
import type { Category } from '@/types';

export function ShowroomScene({ categories }: { categories: Category[] }) {
  const departments = categories.filter((category) => category.isActive !== false).slice(0, 6);

  return (
    <section className="showroom-scene relative isolate overflow-hidden rounded-[2rem] border border-white/10">
      <div className="showroom-scene__glow" />
      <div className="relative z-10 grid min-h-[620px] items-center gap-8 px-6 py-12 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-14">
        <div className="max-w-lg">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F4A261] backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> The VYQOUR experience
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#B99AE8]">Enter the world of style</p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-5xl xl:text-6xl">
            More than a store.<br /><span className="text-[#F4A261]">A space to explore.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/65">
            Explore the VYQOUR floor, discover each clothing department, then shop every piece through our familiar product pages.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">
              Shop all products <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href="#showroom-departments" className="btn-secondary">
              Explore departments <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 text-xs text-white/45">
            <Move3D className="h-4 w-4 text-[#B99AE8]" />
            <span>Immersive visual experience · Standard shopping flow</span>
          </div>
        </div>

        <div className="showroom-stage" aria-label="Stylized three-dimensional fashion showroom">
          <div className="showroom-stage__back-wall">
            <span className="showroom-stage__wordmark">VYQOUR</span>
            <span className="showroom-stage__wall-line" />
            <span className="showroom-stage__wall-label">WEAR YOUR IDENTITY</span>
          </div>
          <div className="showroom-stage__floor" />
          <div className="showroom-rack showroom-rack--left">
            <span className="showroom-rack__bar" />
            <span className="showroom-rack__leg showroom-rack__leg--one" />
            <span className="showroom-rack__leg showroom-rack__leg--two" />
            <span className="showroom-garment showroom-garment--one" />
            <span className="showroom-garment showroom-garment--two" />
            <span className="showroom-garment showroom-garment--three" />
          </div>
          <div className="showroom-pedestal showroom-pedestal--one"><span>01</span></div>
          <div className="showroom-pedestal showroom-pedestal--two"><span>02</span></div>
          <div className="showroom-neon-orbit" />
          <div className="showroom-stage__caption">
            <span>THE NEW FLOOR</span><span>EST. VYQOUR</span>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#140A1F]/75 to-transparent" />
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
          {category.imageUrl && (
            <Image
              src={category.imageUrl}
              alt=""
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover opacity-45 transition duration-700 group-hover:scale-110 group-hover:opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#140A1F] via-[#140A1F]/35 to-transparent" />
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
