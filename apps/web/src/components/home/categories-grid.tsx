'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';
import { resolveCategoryImage } from '@/lib/category-image';
import type { Category } from '@/types';

export function CategoriesGrid({ categories }: { categories: Category[] }) {
  const roots = (categories || []).filter((c) => !c.parentId).slice(0, 7);
  if (!roots.length) return null;

  return (
    <section className="container-px section-pad">
      <SectionHeader eyebrow="Browse the universe" title="Find your silhouette." description="Explore the pieces that make the look yours." href="/shop" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-4">
        {roots.map((c, i) => {
          const src = resolveCategoryImage(c, i === 0 ? 1200 : 800);
          return (
            <motion.div key={c.id} whileHover={{ y: -6, rotateX: 1.5 }} transition={{ duration: 0.25 }} className={i === 0 ? 'md:col-span-2 md:row-span-2' : ''}>
              <Link
                href={`/shop?category=${c.slug}`}
                className={`category-glass-card group relative block h-full min-h-[190px] overflow-hidden rounded-2xl border border-white/10 ${i === 0 ? 'md:min-h-[400px]' : 'md:min-h-[190px]'}`}
              >
                <Image src={src} alt={c.name} fill className="object-cover transition duration-700 group-hover:scale-110" sizes="(max-width:768px) 50vw, 25vw" priority={i === 0} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#100719]/95 via-[#140A1F]/15 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#6425A8]/18 via-transparent to-[#D96B27]/16 opacity-80 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-6">
                  <div>
                    <p className="mb-1 text-[9px] uppercase tracking-[0.26em] text-[#F4A261]">VYQOUR / 0{i + 1}</p>
                    <h3 className="text-lg font-semibold text-white md:text-xl">{c.name}</h3>
                    {c._count && <p className="mt-1 text-xs text-white/55">{c._count.products} pieces</p>}
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-xl transition group-hover:border-[#F4A261] group-hover:bg-[#D96B27]"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
