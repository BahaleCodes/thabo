"use client";

import { useState } from "react";
import { AlertCircle, Check } from "lucide-react";
import type { MainData } from "@/app/lib/types";
import {
  BracketIndex,
  Chevron,
  Reveal,
  buttonClass,
  ButtonArrow,
} from "@/app/components/ui";

function Contact({ data }: { data: MainData }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "sending" | "success" | "error" | null
  >(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!data) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const templateParams = {
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
      time: new Date().toLocaleString(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(templateParams),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body?.error || "Email send failed.");
      }

      setStatus("success");
      setErrorMessage(null);
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(null), 5000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section
      id="contact"
      className="border-y border-ink bg-lime py-section text-ink"
    >
      <div className="page-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-8">
          <BracketIndex index="06" label="Start here" className="!text-ink" />
          <h2 className="mt-10 font-display text-contact font-extrabold">
            Get in touch
            <span
              aria-hidden="true"
              className="ml-[0.06em] inline-block h-[0.16em] w-[0.16em] bg-ink"
            />
          </h2>
          <p className="lead mt-6 max-w-2xl text-ink">{data.contactmessage}</p>

          <form onSubmit={handleSubmit} className="mt-12 max-w-3xl space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Name" htmlFor="contact-name">
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="field"
                />
              </Field>
              <Field label="Email" htmlFor="contact-email">
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="field"
                />
              </Field>
            </div>
            <Field label="Subject" htmlFor="contact-subject">
              <input
                id="contact-subject"
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={handleChange}
                className="field"
              />
            </Field>
            <Field label="Message" htmlFor="contact-message">
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                value={form.message}
                onChange={handleChange}
                className="field resize-none"
              />
            </Field>

            <div className="flex flex-col gap-3 pt-3 sm:flex-row sm:flex-wrap">
              <button
                type="submit"
                disabled={status === "sending"}
                className={buttonClass("ink")}
              >
                {status === "sending" ? "Sending..." : "Send message"}
                <ButtonArrow />
              </button>
              {data.resumedownload && (
                <a
                  href={data.resumedownload}
                  download="Thabo_Mponya_CV_Modern.pdf"
                  className={buttonClass("secondary")}
                >
                  Download CV
                  <ButtonArrow />
                </a>
              )}
            </div>

            <p role="status" aria-live="polite" className="min-h-6 text-small font-semibold">
              {status === "success" && (
                <span className="inline-flex items-center gap-2">
                  <Check size={16} aria-hidden="true" /> Message sent. I will
                  get back to you soon.
                </span>
              )}
              {status === "error" && (
                <span className="inline-flex items-center gap-2">
                  <AlertCircle size={16} aria-hidden="true" />
                  {errorMessage || "Something went wrong. Please try again."}
                </span>
              )}
            </p>
          </form>

          <dl className="mt-10 grid gap-6 border-t border-ink pt-8 sm:grid-cols-2">
            <div>
              <dt className="label text-ink-soft">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${data.email}`}
                  className="inline-flex min-h-11 items-center font-mono text-small"
                >
                  <span className="drawn-link">{data.email}</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="label text-ink-soft">Location</dt>
              <dd className="mt-1 flex min-h-11 items-center font-mono text-small">
                {data.location}
              </dd>
            </div>
          </dl>
        </Reveal>

        <div className="hidden items-center justify-end lg:col-span-4 lg:flex">
          <Chevron fill="ink" echoes={3} className="w-full max-w-sm" />
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label mb-2 block text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}

export default Contact;
