'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function StorefrontAtmosphere() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame = 0;
    let x = window.innerWidth * 0.5;
    let y = window.innerHeight * 0.35;

    const update = () => {
      document.documentElement.style.setProperty('--pointer-x', `${x}px`);
      document.documentElement.style.setProperty('--pointer-y', `${y}px`);
      frame = 0;
    };

    const queueUpdate = (nextX: number, nextY: number) => {
      x = nextX;
      y = nextY;
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const onPointerMove = (event: PointerEvent) => queueUpdate(event.clientX, event.clientY);
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) queueUpdate(touch.clientX, touch.clientY);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchMove);
      window.removeEventListener('touchmove', onTouchMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname?.startsWith('/admin')) return null;
  return <div className="storefront-atmosphere" aria-hidden="true" />;
}
