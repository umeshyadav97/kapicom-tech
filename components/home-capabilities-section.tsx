import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CapabilityGrid } from "@/components/capability-grid";
import { SectionHeading } from "@/components/section-heading";

export function HomeCapabilitiesSection() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              Expertise to keep <span className="serif text-teal">your business</span> moving.
            </>
          }
          description="From the first idea to the everyday details, we bring together the capabilities that help your business make progress."
        />
        <CapabilityGrid />
        <div className="mt-9">
          <Link href="/services" className="text-link">
            Explore all capabilities <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
