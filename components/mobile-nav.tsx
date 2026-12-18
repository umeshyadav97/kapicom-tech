"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/button";

const links = [
  ["What we do", "#services"],
  ["Our approach", "#approach"],
  ["Selected work", "#work"],
  ["About", "#about"],
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="icon"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="md:hidden"
      >
        {open ? <X size={19} /> : <Menu size={19} />}
      </Button>
      {open && (
        <div className="absolute left-0 right-0 top-[76px] z-50 border-t border-white/10 bg-deep px-6 py-7 shadow-2xl md:hidden">
          <nav className="flex flex-col gap-5">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="text-lg text-white">
                {label}
              </a>
            ))}
            <Button href="#contact" size="small" className="mt-2 w-fit" onLinkClick={() => setOpen(false)}>
              Let&apos;s Talk <ArrowUpRight size={17} />
            </Button>
          </nav>
        </div>
      )}
    </>
  );
}
