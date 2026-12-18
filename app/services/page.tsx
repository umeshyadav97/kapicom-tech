import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { CtaPanel } from "@/components/cta-panel";
import { services } from "@/lib/site-data";

export const metadata = { title: "Digital Services" };
export default function ServicesPage() {
 return <main className="pt-[82px]"><section className="bg-deep py-24 text-white md:py-32"><div className="container-shell"><p className="eyebrow !text-mint">Digital services</p><h1 className="display-title mt-7 max-w-5xl text-5xl sm:text-6xl lg:text-7xl">The expertise to <span className="serif text-mint">move business</span> forward.</h1><p className="mt-8 max-w-2xl text-base leading-8 text-white/70">A connected set of services designed to help you build a stronger digital presence, run it with confidence and keep growing.</p></div></section><section className="section-pad bg-paper"><div className="container-shell"><SectionHeading eyebrow="How we help" title={<>Four services. <span className="serif text-teal">One connected approach.</span></>}/><div className="mt-14 divide-y divide-line border-y border-line">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`} className="group grid gap-5 py-9 md:grid-cols-[80px_.8fr_1.2fr_auto] md:items-center"><span className="text-xs font-extrabold tracking-widest text-teal">{s.number}</span><h2 className="text-3xl font-semibold tracking-tight">{s.title}</h2><p className="max-w-xl text-sm leading-7 text-muted">{s.description}</p><ArrowUpRight className="text-teal transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></Link>)}</div></div></section><CtaPanel/></main>;
}
