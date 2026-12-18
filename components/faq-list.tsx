"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site-data";
import { Button } from "@/components/button";
export function FaqList() {
 const [active,setActive]=useState<number|null>(0);
 return <div className="border-t border-line">{faqs.map(([q,a],i)=><div key={q}><Button variant="accordion" aria-expanded={active===i} onClick={()=>setActive(active===i?null:i)}><span>{q}</span><ChevronDown className={`shrink-0 text-teal transition-transform ${active===i?"rotate-180":""}`}/></Button>{active===i&&<p className="max-w-3xl pb-7 pr-12 text-sm leading-7 text-muted">{a}</p>}</div>)}</div>;
}
