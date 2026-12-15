import { Hero } from '@/components/home/hero';
import { ProductRail } from '@/components/home/product-rail';
import { CategoriesGrid } from '@/components/home/categories-grid';
import { WhyUs } from '@/components/home/why-us';
import { InstagramGallery } from '@/components/home/instagram-gallery';
import { serverFetch } from '@/lib/server-api';
import type { Category, Collection, Product } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { resolveCategoryImage } from '@/lib/category-image';
import { SectionHeader } from '@/components/shared/section-header';

export default async function HomePage() {
  const [home, categories, featuredCollections] = await Promise.all([
    serverFetch<{
      featured: Product[];
      newArrivals: Product[];
      trending: Product[];
      bestSellers: Product[];
    }>('/products/home'),
    serverFetch<Category[]>('/categories'),
    serverFetch<Collection[]>('/collections?featured=true'),
  ]);

  const collections = featuredCollections || [];

  return (
    <>
      <Hero />
      <CategoriesGrid categories={categories || []} />
      <section className="container-px pt-10">
        <Link href="/showroom" className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#32104F] via-[#21102D] to-[#4B1C35] p-7 shadow-2xl transition hover:-translate-y-1 hover:border-[#F4A261]/40 sm:flex-row sm:items-center sm:p-10">
          <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full bg-[#6425A8]/35 blur-3xl" />
          <div className="relative"><p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F4A261]">Step inside VYQOUR</p><h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Explore the virtual showroom</h2><p className="mt-2 max-w-xl text-sm text-white/60">Discover departments in an immersive fashion space, then shop products the usual way.</p></div>
          <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D96B27] px-5 py-3 text-sm font-semibold text-[#24102F] transition group-hover:bg-[#F4A261]">Enter showroom <span aria-hidden="true">↗</span></span>
        </Link>
      </section>
      {collections.length > 0 && (
        <section className="container-px section-pad pt-0">
          <SectionHeader
            eyebrow="Collections"
            title="Featured Collections"
            description="Curated drops and identity packs."
            href="/collections"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((c) => {
              const src = resolveCategoryImage(
                {
                  name: c.name,
                  slug: c.slug,
                  imageUrl: c.featuredImageUrl || c.bannerUrl || c.imageUrl,
                },
                900,
              );
              return (
                <Link
                  key={c.id}
                  href={`/shop?collection=${c.slug}`}
                  className="group relative min-h-[200px] overflow-hidden rounded-2xl border border-white/10"
                >
                  <Image
                    src={src}
                    alt={c.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <div className="absolute bottom-0 p-5">
                    <h3 className="text-lg font-medium">{c.name}</h3>
                    {c.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.description}</p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
      <ProductRail
        eyebrow="Curated"
        title="Featured Collection"
        href="/shop?featured=true"
        products={home?.featured || []}
      />
      <ProductRail
        eyebrow="Just dropped"
        title="New Arrivals"
        href="/shop?newArrival=true"
        products={home?.newArrivals || []}
      />
      <ProductRail
        eyebrow="Heat"
        title="Trending Now"
        href="/shop?trending=true"
        products={home?.trending || []}
      />
      <ProductRail
        eyebrow="Most loved"
        title="Best Sellers"
        href="/shop?bestSeller=true"
        products={home?.bestSellers || []}
      />
      <WhyUs />
      <InstagramGallery />
      <section className="container-px pb-24">
        <div className="glass relative overflow-hidden rounded-3xl px-8 py-14 text-center md:px-16">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
            Accessories
          </p>
          <h2 className="relative mt-3 text-3xl font-medium md:text-4xl">Finish the look</h2>
          <p className="relative mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Caps, totes, phone covers, dog tags — details that complete the identity.
          </p>
          <a href="/accessories" className="btn-primary relative mt-8 inline-flex">
            Shop Accessories
          </a>
        </div>
      </section>
    </>
  );
}
