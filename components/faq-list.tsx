"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site-data";
export function FaqList() {
 const [active,setActive]=useState<number|null>(0);
 return <div className="border-t border-line">{faqs.map(([q,a],i)=><div key={q} className="border-b border-line"><button onClick={()=>setActive(active===i?null:i)} className="flex w-full items-center justify-between gap-6 py-6 text-left text-base font-bold"><span>{q}</span><ChevronDown className={`shrink-0 text-teal transition-transform ${active===i?"rotate-180":""}`}/></button>{active===i&&<p className="max-w-3xl pb-7 pr-12 text-sm leading-7 text-muted">{a}</p>}</div>)}</div>;
}
