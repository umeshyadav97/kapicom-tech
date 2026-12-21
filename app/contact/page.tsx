import { Mail, MessageCircle, Globe2 } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/contact",
  "Contact Us",
  "Talk to KAPICOM about web development, e-commerce, digital marketing and support. Based in Bhadohi, working with nearby areas and businesses across India.",
);

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-paper pt-[82px]">
      <section className="bg-deep py-20 text-white md:py-24">
        <div className="container-shell">
          <p className="eyebrow !text-mint">Let&apos;s talk</p>
          <h1 className="display-title mt-7 max-w-4xl text-6xl sm:text-7xl">
            What&apos;s next for <span className="serif text-mint">your business?</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-white/70">
            Tell us what you&apos;re looking to build, improve or manage. We&apos;ll help you work
            out a practical next step for your business.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid gap-14 lg:grid-cols-[.7fr_1.3fr]">
          <aside className="space-y-8">
            <div>
              <Mail className="text-teal" />
              <h2 className="mt-4 font-bold">Email us</h2>
              <a
                href="mailto:dev.umeshyadav97@gmail.com"
                className="mt-2 block text-sm text-muted transition-colors duration-200 hover:text-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                dev.umeshyadav97@gmail.com
              </a>
            </div>
            <div>
              <MessageCircle className="text-teal" />
              <h2 className="mt-4 font-bold">Start a conversation</h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                Share your goals and questions. We&apos;ll help you decide where to begin.
              </p>
            </div>
            <div>
              <Globe2 className="text-teal" />
              <h2 className="mt-4 font-bold">Where we work</h2>
              <p className="mt-2 text-sm leading-7 text-muted">
                Based in Bhadohi, Uttar Pradesh, we work with businesses in Varanasi, Mirzapur and
                across India.
              </p>
            </div>
          </aside>
          <div className="rounded-3xl bg-white p-7 shadow-card md:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
