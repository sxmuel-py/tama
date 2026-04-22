"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "@/constants/site";

export function Navbar({ cartCount }: { cartCount: number }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-black/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 lg:px-8">
        <Link href="#" className="relative h-12 w-14 shrink-0">
          <Image
            src="/TAMA LOGO.jpg"
            alt="Tama Edibles logo"
            fill
            className="object-contain"
            sizes="56px"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link, index) => (
            <Link
              key={link.label}
              href={link.href}
              className={`relative py-2 text-[0.97rem] font-semibold transition hover:text-orange-300 ${
                index === 0 ? "text-orange-400" : "text-white"
              }`}
            >
              {link.label}
              {index === 0 ? (
                <span className="absolute -bottom-3 left-0 h-0.5 w-full rounded-full bg-orange-400" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a href="#cart" className="relative p-2 text-white" aria-label="Shopping cart">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute right-0 top-0 grid h-5 w-5 place-items-center rounded-full bg-orange-500 text-[10px] font-bold text-black">
              {cartCount}
            </span>
          </a>
          <a
            href="#menu"
            className="rounded-md bg-[#ff6a00] px-8 py-3 text-lg font-bold text-white transition hover:bg-[#ff7c1f]"
          >
            Order Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="rounded-full border border-white/10 bg-white/5 p-3 text-white lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-white/8 bg-[#0a0a0a] px-4 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {navLinks.map((link, index) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium ${
                  index === 0 ? "text-orange-400" : "text-white/78"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="#menu"
              className="mt-2 rounded-md bg-[#ff6a00] px-6 py-3 text-center text-sm font-bold text-white"
            >
              Order Now
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
