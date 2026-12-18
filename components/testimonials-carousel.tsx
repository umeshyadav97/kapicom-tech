"use client";

import { useState } from "react";
import { Pause, Play, Star } from "lucide-react";
import { Button } from "@/components/button";
import testimonials from "@/lib/testimonials.json";

function TestimonialCards({ duplicate = false }: { duplicate?: boolean }) {
  return testimonials.map((testimonial) => (
    <article
      key={`${duplicate ? "loop-" : ""}${testimonial.project}-${testimonial.name}`}
      className="testimonial-card flex flex-col rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5"
    >
      <div className="flex items-center gap-1" aria-label="Five stars">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} size={16} strokeWidth={1.7} className="text-teal" aria-hidden="true" />
        ))}
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-5 text-ink">
        &ldquo;{testimonial.headline}&rdquo;
      </h3>
      <blockquote className="mt-2 line-clamp-4 text-[13px] leading-5 text-muted">
        {testimonial.quote}
      </blockquote>
      <div className="mt-auto flex items-center gap-3 pt-4">
        <img
          src={testimonial.image}
          alt=""
          aria-hidden="true"
          className="h-11 w-11 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-deep">{testimonial.name}</p>
          <p className="mt-0.5 truncate text-xs leading-5 text-muted">
            {testimonial.role} · {testimonial.project} · {testimonial.country}
          </p>
        </div>
      </div>
    </article>
  ));
}

export function TestimonialsCarousel() {
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <section className="testimonial-section overflow-hidden bg-[#EAF1ED]" aria-label="Client experiences">
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Client experiences</p>
            <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.06] tracking-[-.055em] sm:mt-6 sm:text-5xl lg:text-[58px]">
              What Our <span className="serif text-teal">Clients Say.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted sm:mt-5 sm:leading-8">
              We believe strong partnerships are built through clear communication, thoughtful execution
              and a shared commitment to progress.
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="small"
            onClick={() => setPaused((current) => !current)}
            aria-pressed={paused}
            className="self-start md:self-auto"
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
            {paused ? "Resume" : "Pause"}
          </Button>
        </div>

        <div
          className="testimonial-marquee mt-6 sm:mt-7"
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
