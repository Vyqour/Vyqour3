import Link from 'next/link';
import { ArrowLeft, Rotate3D } from 'lucide-react';

export const metadata = {
  title: '3D Showroom',
  description: 'Explore the VYQOUR virtual fashion showroom.',
};

export default function ShowroomPage() {
  const sceneUrl = process.env.NEXT_PUBLIC_VYQOUR_SPLINE_HERO_URL;

  return (
    <main className="container-px min-h-[calc(100svh-160px)] py-6 sm:py-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F4A261]">VYQOUR / Digital flagship</p>
          <h1 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">Virtual Showroom</h1>
        </div>
        <Link href="/shop" className="btn-secondary shrink-0 !px-4 !py-2 text-xs"><ArrowLeft className="h-4 w-4" /> Back to shop</Link>
      </div>
      {sceneUrl ? (
        <div className="showroom-frame overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#140A1F]">
          <iframe src={sceneUrl} title="VYQOUR virtual fashion showroom" className="h-[76svh] min-h-[560px] w-full border-0" allow="autoplay; fullscreen" allowFullScreen loading="eager" />
        </div>
      ) : (
        <div className="showroom-frame flex min-h-[560px] flex-col items-center justify-center rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-[#32104F] via-[#1c1028] to-[#6a1d32] px-6 text-center">
          <Rotate3D className="h-10 w-10 text-[#F4A261]" />
          <h2 className="mt-5 text-xl font-semibold text-white">Your 3D flagship is being prepared</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/60">The interactive showroom scene is ready in the Spline editor. Add its published scene URL to NEXT_PUBLIC_VYQOUR_SPLINE_HERO_URL to activate the live 3D viewer here.</p>
          <Link href="/shop" className="btn-primary mt-6">Explore the collection</Link>
        </div>
      )}
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.18em] text-white/35">Drag to orbit · Scroll to zoom · Explore VYQOUR in three dimensions</p>
    </main>
  );
}
