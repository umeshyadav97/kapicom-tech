"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site-data";
import { Button } from "@/components/button";

export function FaqList() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="border-t border-line">
      {faqs.map(([question, answer], index) => {
        const expanded = active === index;
        const answerId = `faq-answer-${index + 1}`;

        return (
          <div key={question}>
            <Button
              variant="accordion"
              aria-expanded={expanded}
              aria-controls={answerId}
              onClick={() => setActive(expanded ? null : index)}
            >
              <span>{question}</span>
              <ChevronDown
                aria-hidden="true"
                className={`shrink-0 text-teal transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              />
            </Button>
            <div
              id={answerId}
              aria-hidden={!expanded}
              inert={!expanded}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-7 pr-12 text-sm leading-7 text-muted">{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
