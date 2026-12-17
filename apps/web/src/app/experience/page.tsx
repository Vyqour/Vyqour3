import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Move3D, ShoppingBag } from "lucide-react";
import { ExperienceScene } from "@/components/experience/experience-scene";

export const metadata: Metadata = {
  title: "The VYQOUR Experience",
  description: "Explore the VYQOUR identity in an interactive 3D environment.",
};

export default function ExperiencePage() {
  return (
    <div className="container-px py-8 pb-20 md:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to VYQOUR
      </Link>

      <section className="mt-8 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div className="max-w-xl">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#D96B27]">
            <Move3D className="h-4 w-4" />
            Beyond the ordinary
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Wear your identity.
            <span className="mt-2 block bg-gradient-to-r from-[#B99AE8] via-[#D96B27] to-[#C62845] bg-clip-text text-transparent">
              Experience it in 3D.
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
            Enter an interactive space inspired by VYQOUR. Explore the scene by
            dragging to rotate and scrolling to zoom. This is a visual
            experience, separate from your shopping cart and product orders.
          </p>
          <Link href="/shop" className="btn-primary mt-7 inline-flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Explore the collection
          </Link>
        </div>

        <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-white/55 lg:justify-end">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Royal purple</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Light & motion</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Interactive 3D</span>
        </div>
      </section>

      <section
        className="mt-10 h-[54vh] min-h-[380px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#100819] shadow-[0_28px_90px_rgba(50,16,79,0.38)] md:mt-14 md:h-[68vh] md:min-h-[520px]"
        aria-label="Interactive VYQOUR 3D environment"
      >
        <div className="experience-canvas h-full w-full">
          <ExperienceScene />
        </div>
      </section>

      <p className="mt-4 text-center text-xs text-white/40">
        Drag to change the viewing angle · Auto-rotation can be interrupted at any time
      </p>
    </div>
  );
}
