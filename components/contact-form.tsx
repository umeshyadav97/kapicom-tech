"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/button";

type ContactFormValues = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

const initialForm: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

const contactEmail = "dev.umeshyadav97@gmail.com";

export function ContactForm() {
  const [draftRequested, setDraftRequested] = useState(false);
  const [form, setForm] = useState(initialForm);

  const update = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`New enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`,
    );

    setDraftRequested(true);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      {draftRequested && (
        <p
          role="status"
          aria-live="polite"
          className="flex items-start gap-2 rounded-xl bg-mist p-4 text-sm text-deep"
        >
          <CheckCircle2 size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>
            We tried to open your email app with the enquiry. If it didn&apos;t open, email us at{" "}
            <a className="font-bold underline underline-offset-2" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </span>
        </p>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          Your name
          <input
            required
            autoComplete="name"
            name="name"
            value={form.name}
            onChange={update}
            placeholder="Name"
            className="field-input"
          />
        </label>
        <label className="field-label">
          Email address
          <input
            required
            autoComplete="email"
            type="email"
            name="email"
            value={form.email}
            onChange={update}
            placeholder="you@company.com"
            className="field-input"
          />
        </label>
        <label className="field-label">
          Company
          <input
            autoComplete="organization"
            name="company"
            value={form.company}
            onChange={update}
            placeholder="Company name"
            className="field-input"
          />
        </label>
        <label className="field-label">
          What can we help with?
          <select name="service" value={form.service} onChange={update} className="field-input">
            <option value="">Select a service</option>
            <option>Build</option>
            <option>Manage</option>
            <option>Grow</option>
            <option>Support</option>
            <option>Not sure yet</option>
          </select>
        </label>
      </div>
      <label className="field-label">
        A little about your project
        <textarea
          required
          rows={5}
          name="message"
          value={form.message}
          onChange={update}
          placeholder="Tell us what you&apos;re looking to achieve..."
          className="field-input resize-y"
        />
      </label>
      <Button type="submit">
        Send enquiry <ArrowUpRight size={17} />
      </Button>
    </form>
  );
}
