import Link from 'next/link';
import Image from 'next/image';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import type { Product } from '@/types';

function imageFor(product: Product) {
  return product.images?.find((image) => image.isPrimary)?.url || product.images?.[0]?.url || '';
}

export function ProductShowroom({ products }: { products: Product[] }) {
  if (!products?.length) return null;

  return (
    <section className="product-showroom-section relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(100,37,168,0.2),transparent_58%)]" />
      <div className="container-px relative">
        <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D96B27]">
              <Sparkles className="h-3.5 w-3.5" /> The VYQOUR edit
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">Objects of <span className="text-[#B99AE8]">identity.</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">A closer look at the pieces shaping the collection. Choose a piece to explore its details.</p>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-[#D96B27]">View all pieces <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="showroom-track">
          {products.slice(0, 4).map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="showroom-object group"
              style={{ '--object-index': index } as CSSProperties}
            >
              <div className="showroom-object__image">
                {imageFor(product) ? <Image src={imageFor(product)} alt={product.name} fill sizes="(max-width: 768px) 76vw, 24vw" className="object-cover transition duration-700 group-hover:scale-105" /> : <div className="h-full w-full bg-gradient-to-br from-[#6425A8] via-[#32104F] to-[#140A1F]" />}
                <div className="showroom-object__shine" />
                <span className="showroom-object__number">0{index + 1}</span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-3">
                <div><h3 className="text-sm font-medium text-white sm:text-base">{product.name}</h3><p className="mt-1 text-xs text-white/45">{product.category?.name || 'VYQOUR collection'}</p></div>
                <span className="text-sm text-[#D96B27]">₹{Number(product.basePrice).toLocaleString('en-IN')}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
