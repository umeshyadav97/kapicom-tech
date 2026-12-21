"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { MouseEvent as ReactMouseEvent, TransitionEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks } from "@/lib/site-data";
import { Button } from "@/components/button";

type RouteProgress = "idle" | "loading" | "complete";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hash, setHash] = useState("");
  const [routeProgress, setRouteProgress] = useState<RouteProgress>("idle");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, [pathname]);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      setRouteProgress((current) => (current === "loading" ? "complete" : "idle"));
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open || !window.matchMedia("(max-width: 1279px)").matches) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const useLightHeader = pathname !== "/" && !scrolled;

  const beginNavigation = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.currentTarget.target === "_blank"
    ) {
      return;
    }

    const destination = new URL(event.currentTarget.href, window.location.href);
    if (destination.origin === window.location.origin && destination.pathname !== pathname) {
      setRouteProgress("loading");
    }
  };

  const isActive = (href: string) => {
    if (href === "/#industries") return pathname === "/" && hash === "#industries";
    return href === "/services"
      ? pathname === "/services" || pathname.startsWith("/services/")
      : pathname === href;
  };

  const finishProgress = (event: TransitionEvent<HTMLDivElement>) => {
    if (routeProgress === "complete" && event.propertyName === "opacity") {
      setRouteProgress("idle");
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${useLightHeader ? "nav-light" : scrolled ? "nav-solid" : "nav-glass"}`}
    >
      <div
        aria-hidden="true"
        onTransitionEnd={finishProgress}
        className={`navigation-progress${routeProgress === "idle" ? "" : ` is-${routeProgress}`}`}
      />
      <div className="mx-auto flex h-[72px] w-[calc(100%-32px)] max-w-[1680px] items-center gap-4 sm:h-[80px] sm:w-[calc(100%-40px)] lg:w-[calc(100%-48px)] xl:h-[84px] xl:gap-5">
        <Link
          href="/"
          onClick={beginNavigation}
          className="flex w-[min(190px,calc(100vw-104px))] shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-4 focus-visible:ring-offset-deep sm:w-[190px] xl:w-[220px]"
          aria-label="KAPICOM Digital Partners home"
        >
          <Image
            src={useLightHeader ? "/kapicom-logo-teal.png" : "/kapicom-logo-white.png"}
            alt="KAPICOM Digital Partners"
            width={2172}
            height={724}
            priority
            className="h-auto w-full"
          />
        </Link>
        <nav className="mx-auto hidden w-fit shrink-0 items-center justify-center gap-6 rounded-full bg-[#0D5151]/80 px-8 py-4 text-[13px] font-extrabold text-white xl:flex xl:gap-8 xl:px-10" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={beginNavigation}
                aria-current={active ? (link.href === "/#industries" ? "location" : "page") : undefined}
                className={`rounded-sm transition-colors duration-200 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-4 focus-visible:ring-offset-deep ${active ? "text-mint" : "hover:text-mint"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden shrink-0 items-center gap-6 xl:flex">
          <Button href="/contact" onLinkClick={beginNavigation}>
            Let&apos;s Talk <ArrowUpRight size={16} />
          </Button>
        </div>
        <Button
          buttonRef={menuButtonRef}
          variant={useLightHeader ? "iconLight" : "icon"}
          className="ml-auto shrink-0 xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      <div
        id="mobile-navigation"
        aria-hidden={!open}
        inert={!open}
        className={`mobile-nav-panel border-t bg-[#102F32] xl:hidden${open ? " is-open" : ""}`}
      >
        <nav className="flex flex-col gap-5 text-sm font-bold text-white" aria-label="Mobile navigation">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={(event) => {
                  beginNavigation(event);
                  setOpen(false);
                  menuButtonRef.current?.focus();
                }}
                aria-current={active ? (link.href === "/#industries" ? "location" : "page") : undefined}
                className={`rounded-sm transition-colors duration-200 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-4 focus-visible:ring-offset-deep ${active ? "text-mint" : "hover:text-mint"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Button
            href="/contact"
            onLinkClick={(event) => {
              beginNavigation(event);
              setOpen(false);
              menuButtonRef.current?.focus();
            }}
            className="w-fit"
          >
            Let&apos;s Talk <ArrowUpRight size={16} />
          </Button>
        </nav>
      </div>
    </header>
  );
}
