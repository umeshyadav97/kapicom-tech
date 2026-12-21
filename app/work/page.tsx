import { ArrowUpRight } from "lucide-react";
import { CtaPanel } from "@/components/cta-panel";
import projects from "@/lib/projects.json";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/work",
  "Selected Website and E-commerce Projects",
  "Explore KAPICOM's e-commerce and digital platform projects, including Ragazza Fashion, SarkariMate and separate Weaventra storefront and admin experiences.",
);

export default function WorkPage() {
  return (
    <main className="pt-[72px] sm:pt-[80px] xl:pt-[84px]">
      <section className="bg-deep py-20 text-white">
        <div className="work-shell">
          <p className="eyebrow !text-mint">Selected work</p>
          <h1 className="display-title mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">
            Thoughtful work. <span className="serif text-mint">Real progress.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-white/70 sm:mt-8 sm:text-base sm:leading-8">
            A selection of e-commerce experiences and digital platforms built to support product
            discovery, customer journeys and day-to-day operations.
          </p>
        </div>
      </section>

      <section className="section-pad bg-paper">
        <div className="work-shell grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 xl:gap-8">
          {projects.map((project, index) => {
            const cardContent = (
              <>
              <div className="relative flex aspect-[1.55] min-h-[190px] items-end justify-between overflow-hidden bg-[#EAF1ED] p-4 sm:aspect-[2.1] sm:min-h-[240px] sm:p-6 xl:min-h-[280px]">
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.client} project preview: ${project.title}`}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-center ${project.url ? "transition-transform duration-700 group-hover:scale-[1.02]" : ""}`}
                  />
                )}
                {project.image && (
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/65 via-deep/10 to-transparent" />
                )}
                {!project.image && (
                  <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border border-teal/15 transition-transform duration-500 group-hover:scale-110" />
                )}
                {!project.image && (
                  <div className="absolute -right-1 -top-14 h-48 w-48 rounded-full border border-teal/15 transition-transform duration-500 group-hover:scale-110" />
                )}
                <span
                  className={`relative z-10 text-sm font-bold ${project.image ? "text-white" : "text-teal"}`}
                >
                  Project 0{index + 1}
                </span>
                {!project.image && (
                  <span className="relative z-10 text-6xl font-semibold tracking-[-.08em] text-deep/80 sm:text-7xl">
                    {project.initials}
                  </span>
                )}
              </div>
              {project.gallery.length > 0 && (
                <div className="flex items-center gap-3 border-b border-line bg-[#FBFCFB] px-5 py-3 sm:px-7">
                  {project.gallery.map((image, imageIndex) => (
                    <img
                      key={image}
                      src={image}
                      alt={`${project.client} additional screen ${imageIndex + 1}`}
                      loading="lazy"
                      className="h-16 w-28 rounded-lg border border-line object-cover object-top"
                    />
                  ))}
                  <span className="text-xs font-semibold text-muted">
                    Additional product screen
                  </span>
                </div>
              )}
              <div className="p-5 sm:p-7">
                <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-teal">
                  {project.category}
                </p>
                <div className="mt-2 flex items-center justify-between gap-4">
                  <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                    {project.title}
                  </h2>
                  {project.url && (
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-teal transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  )}
                </div>
                <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{project.description}</p>
              </div>
              </>
            );
            const className = project.url
              ? "group min-w-0 overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-4"
              : "min-w-0 overflow-hidden rounded-2xl border border-line bg-white";

            return project.url ? (
              <a
                data-reveal
                href={project.url}
                key={project.client}
                target={project.url.startsWith("http") ? "_blank" : undefined}
                rel={project.url.startsWith("http") ? "noreferrer" : undefined}
                className={className}
              >
                {cardContent}
              </a>
            ) : (
              <article data-reveal key={project.client} className={className}>
                {cardContent}
              </article>
            );
          })}
        </div>
      </section>

      <CtaPanel />
    </main>
  );
}
