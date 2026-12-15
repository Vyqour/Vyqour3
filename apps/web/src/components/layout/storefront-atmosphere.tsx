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
    const onPointerMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onTouchMove = (event: TouchEvent) => {\n      const touch = event.touches[0];\n      if (!touch) return;\n      x = touch.clientX;\n      y = touch.clientY;\n      if (!frame) frame = window.requestAnimationFrame(update);\n    };\n    window.addEventListener('pointermove', onPointerMove, { passive: true });\n    window.addEventListener('touchstart', onTouchMove, { passive: true });\n    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);\n      window.removeEventListener('touchstart', onTouchMove);\n      window.removeEventListener('touchmove', onTouchMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname?.startsWith('/admin')) return null;
  return <div className="storefront-atmosphere" aria-hidden="true" />;
}
