import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

const reasons = [
  "One partner across connected digital needs",
  "Flexible support shaped around your business",
  "Clear communication and practical delivery",
  "A focus on lasting value, not quick fixes",
];

export function WhyKapicomSection() {
  return (
    <section className="section-pad bg-paper">
      <div className="container-shell grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <SectionHeading
            eyebrow="Why KAPICOM"
            title={
              <>
                A partner for <span className="serif text-teal">what comes next.</span>
              </>
            }
          />
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div key={reason} className="flex gap-3 border-t border-line pt-5">
              <CheckCircle2 size={18} className="mt-1 shrink-0 text-teal" />
              <p className="text-sm font-semibold leading-6">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
