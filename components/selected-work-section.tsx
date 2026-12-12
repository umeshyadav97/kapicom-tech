import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/lib/site-data";

export function SelectedWorkSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Thoughtful work. <span className="serif text-teal">Real progress.</span>
              </>
            }
            description="A glimpse of the digital experiences and business challenges we help move forward."
          />
          <Link href="/work" className="text-link mb-2">
            View our work <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <Link href="/work" key={project.title} className="group">
              <div className="relative aspect-[1.45] overflow-hidden rounded-2xl bg-mist">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${project.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/55 to-transparent" />
              </div>
              <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[.18em] text-teal">
                {project.category}
              </p>
              <div className="mt-2 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
                <ArrowUpRight className="shrink-0 text-teal" />
              </div>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{project.description}</p>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">
          Portfolio examples are illustrative placeholders. Replace with approved project work
          before publishing.
        </p>
      </div>
    </section>
  );
}
