import { SectionHeader } from '@/components/shared/section-header';
import { Sparkles } from 'lucide-react';

const tiles = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  label: ['Street', 'Studio', 'Detail', 'Fit', 'Night', 'Drop'][i],
}));

export function InstagramGallery() {
  return (
    <section className="container-px section-pad">
      <SectionHeader eyebrow="@vyqour" title="On the feed" description="Tag us wearing your identity." />
      <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {tiles.map((t, i) => (
          <div key={t.id} className="feed-glass-card group relative aspect-square overflow-hidden rounded-2xl p-4">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6425A8]/25 via-transparent to-[#D96B27]/20 opacity-70 transition duration-500 group-hover:opacity-100" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
              <Sparkles className="h-5 w-5 text-[#F4A261] transition duration-500 group-hover:scale-125 group-hover:rotate-12" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/65">{t.label}</span>
              <span className="text-[9px] text-white/35">VYQOUR / 0{i + 1}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
