"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

interface ContactFormProps {
  serviceOptions: string[];
}

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm({ serviceOptions }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      service_interested_in: String(formData.get("service_interested_in") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-redprimary/40 bg-redprimary/10 p-8">
        <h3 className="font-heading text-xl font-semibold text-textprimary">
          Thanks — message sent.
        </h3>
        <p className="mt-2 text-sm text-textsecondary">
          We&rsquo;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-textprimary">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-lg border border-bordercustom bg-bgcard px-4 py-3 text-sm text-textprimary outline-none focus:border-redprimary"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-textprimary">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-bordercustom bg-bgcard px-4 py-3 text-sm text-textprimary outline-none focus:border-redprimary"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium text-textprimary">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="w-full rounded-lg border border-bordercustom bg-bgcard px-4 py-3 text-sm text-textprimary outline-none focus:border-redprimary"
          />
        </div>
        <div>
          <label
            htmlFor="service_interested_in"
            className="mb-2 block text-sm font-medium text-textprimary"
          >
            Service Interested In
          </label>
          <select
            id="service_interested_in"
            name="service_interested_in"
            className="w-full rounded-lg border border-bordercustom bg-bgcard px-4 py-3 text-sm text-textprimary outline-none focus:border-redprimary"
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-textprimary">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full rounded-lg border border-bordercustom bg-bgcard px-4 py-3 text-sm text-textprimary outline-none focus:border-redprimary"
        />
      </div>

      {status === "error" && errorMessage && (
        <p className="text-sm text-redglow">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 rounded-full bg-redprimary px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-redglow hover:shadow-lg hover:shadow-redprimary/30 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" && <Loader2 size={16} className="animate-spin" />}
        Send Message
      </button>
    </form>
  );
}
