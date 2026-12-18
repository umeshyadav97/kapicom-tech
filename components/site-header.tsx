"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site-data";
import { Button } from "@/components/button";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const useLightHeader = pathname !== "/" && !scrolled;
  const logoSrc = useLightHeader ? "/kapicom-logo-darkbg.png" : "/kapicom-logo-white.png";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${useLightHeader ? "nav-light" : scrolled ? "nav-solid" : "nav-glass"}`}
    >
      <div className="mx-auto flex h-[72px] w-[calc(100%-32px)] max-w-[1680px] items-center gap-4 sm:h-[80px] sm:w-[calc(100%-40px)] lg:w-[calc(100%-48px)] xl:h-[84px] xl:gap-5">
        <Link
          href="/"
          className="flex w-[min(190px,calc(100vw-104px))] shrink-0 items-center sm:w-[190px] xl:w-[220px]"
          aria-label="KAPICOM Digital Partners home"
        >
          <Image
            src={logoSrc}
            alt="KAPICOM Digital Partners"
            width={2172}
            height={724}
            priority
            className="h-auto w-full"
          />
        </Link>
        <nav className="mx-auto hidden w-fit shrink-0 items-center justify-center gap-6 rounded-full bg-[#0D5151]/80 px-8 py-4 text-[13px] font-extrabold text-white xl:flex xl:gap-8 xl:px-10">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href} className="transition-colors hover:text-mint">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden shrink-0 items-center gap-6 xl:flex">
          <Button href="/contact">
            Let&apos;s Talk <ArrowUpRight size={16} />
          </Button>
        </div>
        <Button
          variant="icon"
          className="ml-auto shrink-0 xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#102F32] px-6 py-6 xl:hidden">
          <nav className="flex flex-col gap-5 text-sm font-bold text-white">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Button href="/contact" className="w-fit" onLinkClick={() => setOpen(false)}>
              Let&apos;s Talk <ArrowUpRight size={16} />
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
