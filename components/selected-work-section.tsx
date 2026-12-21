import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import projects from "@/lib/projects.json";
import { Button } from "@/components/button";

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
            description="A selection of e-commerce experiences and digital platforms built to support product discovery, customer journeys and day-to-day operations."
          />
        </div>
        <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:mt-12">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => (
              <a
                data-reveal
                href={project.url}
                key={project.client}
                target={project.url.startsWith("http") ? "_blank" : undefined}
                rel={project.url.startsWith("http") ? "noreferrer" : undefined}
                className="group min-w-0 overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
              >
                <div className="relative aspect-[1.75] min-h-[220px] overflow-hidden bg-[#EAF1ED] sm:min-h-[280px]">
                  {project.image && (
                    <img
                      src={project.image}
                      alt={`${project.title} website banner`}
                      className="absolute inset-0 h-full w-full object-cover object-[center_40%] transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  )}
                  {!project.image && (
                    <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border border-teal/15 transition-transform duration-500 group-hover:scale-110" />
                  )}
                  {!project.image && (
                    <div className="absolute -right-1 -top-14 h-48 w-48 rounded-full border border-teal/15 transition-transform duration-500 group-hover:scale-110" />
                  )}
                  {!project.image && (
                    <span className="absolute bottom-5 left-5 text-6xl font-semibold tracking-[-.08em] text-deep/80 sm:bottom-7 sm:left-7 sm:text-7xl">
                      {project.initials}
                    </span>
                  )}
                </div>
                <div className="bg-[#FBFCFB] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-[.16em] text-teal/80">{project.category}</p>
                    <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-muted/70">Project 0{index + 1}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight text-ink/90 sm:text-xl">{project.title}</h3>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line/80 text-teal/80 transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-xl text-xs leading-6 text-muted">
                    {project.description}
                  </p>
                </div>
              </a>
            ))}
        </div>
        <div className="mt-6 flex justify-end sm:mt-8">
          <Button href="/work" variant="primary">
            View Our Work <ArrowUpRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
