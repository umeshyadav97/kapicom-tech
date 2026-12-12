"use client";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links = [["What we do","#services"],["Our approach","#approach"],["Selected work","#work"],["About","#about"]];
export function MobileNav() {
  const [open,setOpen] = useState(false);
  return <>
    <button aria-label={open ? "Close navigation" : "Open navigation"} onClick={()=>setOpen(!open)} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white md:hidden">
      {open ? <X size={19}/> : <Menu size={19}/>}
    </button>
    {open && <div className="absolute left-0 right-0 top-[76px] z-50 border-t border-white/10 bg-deep px-6 py-7 shadow-2xl md:hidden">
      <nav className="flex flex-col gap-5">
        {links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)} className="text-lg text-white">{label}</a>)}
        <a href="#contact" onClick={()=>setOpen(false)} className="mt-2 inline-flex items-center gap-2 text-mint">Start a conversation <ArrowUpRight size={17}/></a>
      </nav>
    </div>}
  </>;
}
