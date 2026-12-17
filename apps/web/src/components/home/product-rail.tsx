'use client';

import { useRef } from 'react';
import { ProductCard } from '@/components/shared/product-card';
import { SectionHeader } from '@/components/shared/section-header';
import type { Product } from '@/types';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function ProductRail({
  eyebrow,
  title,
  description,
  href,
  products,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  products: Product[];
}) {
  const railRef = useRef<HTMLDivElement>(null);
  if (!products?.length) return null;

  const slide = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * Math.max(280, rail.clientWidth * 0.78), behavior: 'smooth' });
  };

  return (
    <section className="container-px section-pad">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="min-w-0 flex-1">
          <SectionHeader eyebrow={eyebrow} title={title} description={description} href={href} />
        </div>
        <div className="mb-1 hidden shrink-0 gap-2 sm:flex">
          <button type="button" onClick={() => slide(-1)} aria-label={`Scroll ${title} left`} className="rail-control"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" onClick={() => slide(1)} aria-label={`Scroll ${title} right`} className="rail-control"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div ref={railRef} className="hanger-rail flex gap-4 overflow-x-auto pb-5 md:gap-6" aria-label={title}>
        {products.map((p, i) => (
          <div key={p.id} className="hanger-item w-[68%] shrink-0 sm:w-[42%] md:w-[31%] lg:w-[23%]">
            <ProductCard product={p} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
