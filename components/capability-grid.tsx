import { services } from "@/lib/site-data";
import Link from "next/link";

export function CapabilityGrid() {
  return <div className="mt-8 grid gap-0 border-y border-line sm:mt-10 md:grid-cols-2 lg:mt-14">
    {services.map((service,i)=>{const Icon=service.icon;return <article data-reveal key={service.slug} className={`grid gap-4 py-7 sm:gap-6 sm:py-9 md:grid-cols-[48px_1fr] md:items-start md:gap-4 lg:grid-cols-[64px_1fr] lg:gap-5 ${i%2===0?"md:pr-6 lg:pr-10":"md:border-l md:border-line md:pl-6 lg:pl-10"} ${i>1?"border-t border-line":""}`}>
      <span className="text-xs font-extrabold tracking-[.16em] text-teal">{service.number}</span>
      <div><div className="flex items-center gap-3"><Link href={`/services/${service.slug}`} className="rounded-sm text-3xl font-semibold tracking-[-.05em] transition-colors hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2">{service.title}</Link><Icon size={19} className="text-teal"/></div><p className="mt-3 max-w-md text-sm leading-7 text-muted">{service.description}</p><div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">{service.items.slice(0,3).map(item=><span key={item} className="text-[11px] font-semibold text-ink/70">{item}</span>)}</div></div>
    </article>})}
  </div>;
}
