"use client";

import { useState } from "react";
import { Pause, Play, Quote } from "lucide-react";

const testimonials = [
  {
    quote: "The team helped us bring our digital priorities into focus and gave us a clear path forward.",
    name: "Demo Client 01",
    country: "India",
  },
  {
    quote: "Communication felt thoughtful and practical from the first conversation through delivery.",
    name: "Demo Client 02",
    country: "United States",
  },
  {
    quote: "We had several moving parts to manage. Having one partner made the work feel much more connected.",
    name: "Demo Client 03",
    country: "United Kingdom",
  },
  {
    quote: "The process was clear, collaborative, and shaped around what our business actually needed.",
    name: "Demo Client 04",
    country: "Australia",
  },
  {
    quote: "We appreciated the team's attention to detail and steady support as the project progressed.",
    name: "Demo Client 05",
    country: "Singapore",
  },
  {
    quote: "Our online experience is easier to manage, and we have a much clearer plan for what comes next.",
    name: "Demo Client 06",
    country: "Canada",
  },
  {
    quote: "The recommendations were easy to understand and the work moved forward without unnecessary complexity.",
    name: "Demo Client 07",
    country: "United Arab Emirates",
  },
  {
    quote: "It felt like a genuine partnership, with thoughtful input at each stage of the work.",
    name: "Demo Client 08",
    country: "New Zealand",
  },
  {
    quote: "The team brought our website and day-to-day digital needs together in a more coherent way.",
    name: "Demo Client 09",
    country: "India",
  },
  {
    quote: "We valued the clear updates, considered approach, and ongoing focus on useful improvements.",
    name: "Demo Client 10",
    country: "Germany",
  },
];

function TestimonialCards({ duplicate = false }: { duplicate?: boolean }) {
  return testimonials.map((testimonial) => (
    <article
      key={`${duplicate ? "loop-" : ""}${testimonial.name}`}
      className="testimonial-card flex min-h-[250px] flex-col rounded-2xl border border-line bg-white p-6 shadow-card md:p-7"
    >
      <Quote size={23} className="shrink-0 text-teal" aria-hidden="true" />
      <blockquote className="mt-5 flex-1 text-sm leading-7 text-ink">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <div className="mt-6 border-t border-line pt-4 text-right">
        <p className="text-sm font-extrabold text-deep">{testimonial.name}</p>
        <p className="mt-1 text-xs text-muted">{testimonial.country}</p>
      </div>
    </article>
  ));
}

export function TestimonialsCarousel() {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <section className="section-pad overflow-hidden bg-[#EAF1ED]" aria-label="Sample testimonials">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Demo content - replace before publishing</p>
            <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.055em] sm:text-5xl lg:text-[58px]">
              Good work is built <span className="serif text-teal">together.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-8 text-muted">
              These sample quotes show how client feedback could appear. Replace them with approved
              testimonials before publishing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPaused((current) => !current)}
            aria-pressed={paused}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-line bg-white px-4 text-xs font-bold text-deep transition hover:border-teal hover:text-teal md:self-auto"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
            {paused ? "Resume" : "Pause"}
          </button>
        </div>

        <div
          className="testimonial-marquee mt-12"
          aria-label="Testimonials move continuously from right to left"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className={`testimonial-marquee__track${paused || hovered ? " is-paused" : ""}`}>
            <div className="testimonial-marquee__group">
              <TestimonialCards />
            </div>
            <div className="testimonial-marquee__group" aria-hidden="true">
              <TestimonialCards duplicate />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
