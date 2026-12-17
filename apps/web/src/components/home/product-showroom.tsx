import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Product } from "@/types";
import { ProductShowroomExperience } from "./product-showroom-experience";

export function ProductShowroom({ products }: { products: Product[] }) {
  if (!products?.length) return null;

  return (
    <section className="product-showroom-section relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(100,37,168,0.2),transparent_58%)]" />
      <div className="container-px relative">
        <div className="mb-8 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D96B27]">
              <Sparkles className="h-3.5 w-3.5" /> The VYQOUR edit
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Objects of <span className="text-[#B99AE8]">identity.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/55">
              Explore the collection in a spatial product gallery. Drag to change your view and select a display to open its product page.
            </p>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-[#D96B27]">
            View all pieces <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <ProductShowroomExperience products={products.slice(0, 4)} />
      </div>
    </section>
  );
}
