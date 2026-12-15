"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const linkCls = (h: string) =>
    `py-2 px-3 text-sm lg:text-base transition-colors ${
      pathname === h ? "text-yellow-400 font-semibold" : "text-white hover:text-yellow-300"
    }`;

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-[#335f92] text-white shadow-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" alt="SkillKwiz Logo" width={94} height={92} priority className="h-14 w-auto object-contain" />
          <span className="text-xl font-bold tracking-wide">SkillKwiz</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={linkCls(l.href)}>{l.label}</Link>
          ))}
          <Link href="/services" className="ml-3 rounded-full border border-white px-4 py-1.5 text-sm transition-colors hover:bg-white hover:text-[#335f92]">Sign In</Link>
          <Link href="/services" className="rounded-full bg-[#f73e5d] px-4 py-1.5 text-sm font-medium transition-opacity hover:opacity-90">Sign Up</Link>
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col items-center gap-1 border-t border-white/20 bg-[#335f92] pb-4">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`${linkCls(l.href)} w-full py-3 text-center text-lg`}>{l.label}</Link>
          ))}
          <div className="mt-2 flex gap-3">
            <Link href="/services" onClick={() => setOpen(false)} className="rounded-full border border-white px-5 py-2 text-sm">Sign In</Link>
            <Link href="/services" onClick={() => setOpen(false)} className="rounded-full bg-[#f73e5d] px-5 py-2 text-sm font-medium">Sign Up</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
