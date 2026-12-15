import { ProductRail } from '@/components/home/product-rail';
import { ShowroomDepartments, ShowroomScene } from '@/components/showroom/showroom-scene';
import { serverFetch } from '@/lib/server-api';
import type { Category, Product } from '@/types';

export const metadata = {
  title: 'Virtual Showroom',
  description: 'Explore the VYQOUR fashion floor and shop the latest clothing collections.',
};

export default async function ShowroomPage() {
  const [categories, home] = await Promise.all([
    serverFetch<Category[]>('/categories'),
    serverFetch<{
      featured: Product[];
      newArrivals: Product[];
      trending: Product[];
      bestSellers: Product[];
    }>('/products/home'),
  ]);

  return (
    <div className="container-px space-y-16 py-8 md:py-12">
      <ShowroomScene categories={categories || []} />
      <section>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B99AE8]">Choose your floor</p>
            <h2 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Explore departments</h2>
            <p className="mt-2 text-sm text-muted-foreground">Departments stay connected to your live product catalogue.</p>
          </div>
        </div>
        <ShowroomDepartments categories={categories || []} />
      </section>
      <ProductRail
        eyebrow="Fresh on the floor"
        title="New arrivals"
        description="Newly published products appear here automatically. No 3D model upload is required."
        href="/shop?newArrival=true"
        products={home?.newArrivals || []}
      />
      <ProductRail
        eyebrow="VYQOUR selection"
        title="Featured pieces"
        href="/shop?featured=true"
        products={home?.featured || []}
      />
      <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#32104F]/80 via-[#21102D] to-[#4B1C35]/70 px-6 py-10 text-center sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F4A261]">Your style, your choice</p>
        <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">Found your next favourite?</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/60">Open the regular shop to search, filter, choose sizes and colours, add to bag and check out as usual.</p>
        <a href="/shop" className="btn-primary mt-6 inline-flex">Browse all products</a>
      </div>
    </div>
  );
}
