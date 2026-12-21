import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/site-data";
import { CtaPanel } from "@/components/cta-panel";
import { Button } from "@/components/button";
import { ServiceDescription } from "@/components/service-description";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams(){ return services.map(s=>({slug:s.slug})); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const service = services.find((item) => item.slug === slug);
 if (!service) return { title: "Service not found", robots: { index: false, follow: false } };
 const descriptions: Record<string, string> = {
  build: "Website development, e-commerce stores and custom digital platforms designed around your business and customers.",
  manage: "E-commerce store and marketplace operations, including product listings, catalogue organisation and ongoing store tasks.",
  grow: "SEO, Google Business Profile management, social media and digital advertising to improve how customers discover your business.",
  support: "Website maintenance, technical troubleshooting and performance improvements to keep your digital platforms working reliably.",
 };
 return pageMetadata(
  `/services/${service.slug}`,
  `${service.title} Services`,
  descriptions[service.slug] ?? service.description,
 );
}
export default async function ServiceDetail({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const service=services.find(s=>s.slug===slug); if(!service) notFound();
 const Icon=service.icon;
 return <main className="pt-[82px]"><section className="bg-deep py-24 text-white md:py-32"><div className="container-shell"><Button href="/services" variant="secondaryDark" size="small"><ArrowLeft size={14}/> All services</Button><div className="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end"><div><p className="eyebrow !text-mint">{service.number} / Digital services</p><h1 className="display-title mt-6 text-6xl sm:text-7xl">{service.title}<span className="text-mint">.</span></h1><p className="mt-7 max-w-2xl text-xl leading-8 text-white/75"><ServiceDescription service={service.slug} text={service.subtitle} /></p></div><Icon size={74} strokeWidth={1} className="text-mint"/></div></div></section><section className="section-pad bg-paper"><div className="container-shell grid gap-12 lg:grid-cols-[1fr_.8fr]"><div><p className="eyebrow">What this means for you</p><h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight"><ServiceDescription service={service.slug} text={service.description} /></h2><p className="mt-7 max-w-2xl text-sm leading-8 text-muted">{service.detail}</p></div><div data-reveal className="rounded-2xl bg-white p-8 shadow-card"><p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal">What we can help with</p><ul className="mt-7 space-y-5">{service.items.map(item=><li key={item} className="flex items-start gap-3 text-sm font-semibold"><Check size={17} className="mt-0.5 text-teal"/>{item}</li>)}</ul><Button href="/contact" className="mt-9">Discuss your needs <ArrowUpRight size={16}/></Button></div></div></section><CtaPanel/></main>;
}
