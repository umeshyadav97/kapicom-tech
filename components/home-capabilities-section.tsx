import { ArrowUpRight } from "lucide-react";
import { CapabilityGrid } from "@/components/capability-grid";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/button";

export function HomeCapabilitiesSection() {
  return (
    <section id="capabilities" className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Digital Services"
          title={
            <>
              Expertise to keep <span className="serif text-teal">your business</span> moving.
            </>
          }
          description="From the first idea to the everyday details, we bring together the digital services that help your business make progress."
        />
        <CapabilityGrid />
        <div className="mt-9">
          <Button href="/services" variant="text">
            Explore All Services <ArrowUpRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
