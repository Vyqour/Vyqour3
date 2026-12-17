'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  Camera,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCartStore } from '@/store/cart-store';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';

const nav = [
  { href: '/shop', label: 'SHOP' },
  { href: '/collections', label: 'COLLECTIONS' },
  { href: '/accessories', label: 'ACCESSORIES' },
  { href: '/about', label: 'ABOUT' },
  { href: '/blog', label: 'JOURNAL' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const cart = useCartStore((s) => s.cart);
  const fetchCart = useCartStore((s) => s.fetchCart);
  const user = useAuthStore((s) => s.user);
  const count = cart?.summary?.itemCount || 0;

  useEffect(() => {
    fetchCart().catch(() => undefined);
  }, [fetchCart]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="vyqour-header sticky top-0 z-50 w-full">
      <div className="container-px flex h-16 items-center justify-between gap-4 md:h-[76px]">
        <button
          className="inline-flex h-10 w-10 items-center justify-center text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link href="/" className="flex items-center gap-2 text-white" aria-label="VYQOUR home">
          <span className="text-xl font-black tracking-[0.24em] sm:text-2xl">VYQOUR<span className="text-[#D96B27]">.</span></span>
        </Link>

        <nav className="hidden items-center gap-7 lg:gap-9 md:flex" aria-label="Main navigation">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'vyqour-nav-link relative py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors lg:text-[11px]',
                  active ? 'text-white' : 'text-white/65',
                )}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="vyqour-nav-indicator"
                    className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[#F4A261]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5 text-white sm:gap-1">
          <button
            className="vyqour-icon-button"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search className="h-[18px] w-[18px]" />
          </button>
          <Link href="/wishlist" className="vyqour-icon-button hidden sm:inline-flex" aria-label="Wishlist">
            <Heart className="h-[18px] w-[18px]" />
          </Link>
          <Link
            href={user ? '/account' : '/login'}
            className="vyqour-icon-button"
            aria-label="Account"
          >
            <User className="h-[18px] w-[18px]" />
          </Link>
          <Link href="/cart" className="vyqour-icon-button relative" aria-label="Cart">
            <ShoppingBag className="h-[18px] w-[18px]" />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D96B27] px-1 text-[9px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-white/10 bg-[#140A1F] px-4 py-3">
          <form
            className="container-px flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (q.trim()) window.location.href = `/shop?search=${encodeURIComponent(q.trim())}`;
            }}
          >
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="SEARCH TEES, HOODIES, ACCESSORIES..."
              className="input-field"
            />
            <Button type="submit">SEARCH</Button>
          </form>
        </div>
      )}

      {open && (
        <div className="border-t border-white/10 bg-[#140A1F] px-5 py-6 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn('border-b border-white/10 py-4 text-sm font-bold uppercase tracking-[0.2em]', active ? 'text-[#F4A261]' : 'text-white')}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link href="/contact" className="py-4 text-sm font-bold uppercase tracking-[0.2em] text-white/70">
              CONTACT
            </Link>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white/70"
            >
              <Camera className="h-4 w-4" /> INSTAGRAM
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
