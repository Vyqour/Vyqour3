import { Shield, Sparkles, Truck, RefreshCcw } from 'lucide-react';
import { SectionHeader } from '@/components/shared/section-header';

const items = [
  {
    icon: Sparkles,
    title: 'Premium GSM',
    body: 'Considered fabrics, substantial weight, and refined finishes selected for comfort that lasts.',
  },
  {
    icon: Truck,
    title: 'India-wide Delivery',
    body: 'Reliable delivery across India, with convenient payment options at checkout.',
  },
  {
    icon: RefreshCcw,
    title: 'Easy Returns',
    body: 'A clear, straightforward returns process on eligible pieces. Explore our returns policy before ordering.',
  },
  {
    icon: Shield,
    title: 'Secure Checkout',
    body: 'Protected payment options, secure order handling, and support when you need it.',
  },
];

export function WhyUs() {
  return (
    <section className="container-px section-pad">
      <SectionHeader eyebrow="Why VYQOUR" title="Made to stand apart." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, body }) => (
          <div key={title} className="glass-hover rounded-2xl p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary-glow">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-medium">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
