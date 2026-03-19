"use client";

import { useRef, useState } from "react";
import {
  ADD_ON_SHORT_LABELS,
  calculateQuoteEstimate,
  QUOTE_FORM_ADD_ONS_ORDER,
} from "@/lib/quotePricing";
import type {
  AddOn,
  PropertyType,
  QuoteFormData,
  QuoteRequestPayload,
  ServiceArea,
} from "@/types/quote";

const ERROR_FIELD_ORDER: (keyof QuoteFormData)[] = [
  "bedrooms",
  "bathrooms",
  "squareFootage",
  "propertyType",
  "serviceArea",
  "name",
  "email",
  "phone",
];

function scrollToFirstFormError(errors: QuoteErrors) {
  for (const key of ERROR_FIELD_ORDER) {
    if (!errors[key]) continue;
    const el = document.getElementById(String(key));
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (el instanceof HTMLElement && "focus" in el) {
      el.focus({ preventScroll: true });
    }
    break;
  }
}

type QuoteErrors = Partial<Record<keyof QuoteFormData, string>>;

const DEFAULT_FORM: QuoteFormData = {
  bedrooms: 1,
  bathrooms: 1,
  squareFootage: 800,
  propertyType: "residential",
  serviceArea: "Franklin",
  addOns: [],
  name: "",
  email: "",
  phone: "",
};

export function QuoteForm() {
  const estimatePanelRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState<QuoteFormData>(DEFAULT_FORM);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [quoteResult, setQuoteResult] = useState<ReturnType<
    typeof calculateQuoteEstimate
  > | null>(null);

  function handleNumberChange(
    field: "bedrooms" | "bathrooms" | "squareFootage",
    value: string,
  ) {
    const parsed = Number(value);
    setFormData((prev) => ({ ...prev, [field]: Number.isNaN(parsed) ? 0 : parsed }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleTextChange(field: "name" | "email" | "phone", value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSelectChange(field: "propertyType" | "serviceArea", value: string) {
    setFormData((prev) => ({ ...prev, [field]: value as PropertyType & ServiceArea }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function toggleAddOn(addOn: AddOn) {
    setFormData((prev) => {
      const hasAddOn = prev.addOns.includes(addOn);
      const addOns = hasAddOn
        ? prev.addOns.filter((item) => item !== addOn)
        : [...prev.addOns, addOn];
      return { ...prev, addOns };
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      requestAnimationFrame(() => scrollToFirstFormError(validationErrors));
      return;
    }

    const estimate = calculateQuoteEstimate(formData);
    const payload: QuoteRequestPayload = {
      formData,
      estimate,
      source: "website_quote_form",
      submittedAt: new Date().toISOString(),
    };

    setQuoteResult(estimate);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Unable to submit quote request.");
      }

      setSubmitSuccess(
        "Thanks — we received your details. We'll follow up shortly to confirm your final quote.",
      );
    } catch {
      setSubmitError(
        "We couldn't send your request just now, but your estimate is saved below. Please call or text us if it's urgent.",
      );
    } finally {
      setIsSubmitting(false);
      requestAnimationFrame(() => {
        estimatePanelRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        estimatePanelRef.current?.focus({ preventScroll: true });
      });
    }
  }

  return (
    <section id="quote" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">
          Instant Quote
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <h2 className="text-3xl font-bold tracking-tight">
            Get a Fast Cleaning Estimate
          </h2>
          <p className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
            About 2 minutes
          </p>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Tell us about your home or rental and we&apos;ll show a ballpark range right
          away. Our team confirms everything before your appointment.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          noValidate
          aria-busy={isSubmitting}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField
              id="bedrooms"
              label="Number of bedrooms"
              hint="Count all sleeping rooms."
              error={errors.bedrooms}
              required
            >
              <input
                id="bedrooms"
                type="number"
                min={0}
                inputMode="numeric"
                value={formData.bedrooms}
                onChange={(event) => handleNumberChange("bedrooms", event.target.value)}
                className={inputClass(errors.bedrooms)}
                placeholder="e.g. 3"
              />
            </FormField>

            <FormField
              id="bathrooms"
              label="Number of bathrooms"
              hint="Full and half baths all count."
              error={errors.bathrooms}
              required
            >
              <input
                id="bathrooms"
                type="number"
                min={0}
                inputMode="numeric"
                value={formData.bathrooms}
                onChange={(event) => handleNumberChange("bathrooms", event.target.value)}
                className={inputClass(errors.bathrooms)}
                placeholder="e.g. 2"
              />
            </FormField>

            <FormField
              id="squareFootage"
              label="Square footage"
              hint="Approximate total heated sq ft is fine."
              error={errors.squareFootage}
              required
            >
              <input
                id="squareFootage"
                type="number"
                min={100}
                step={10}
                inputMode="numeric"
                value={formData.squareFootage}
                onChange={(event) =>
                  handleNumberChange("squareFootage", event.target.value)
                }
                className={inputClass(errors.squareFootage)}
                placeholder="e.g. 1800"
              />
            </FormField>

            <FormField
              id="propertyType"
              label="Property type"
              error={errors.propertyType}
              required
            >
              <select
                id="propertyType"
                value={formData.propertyType}
                onChange={(event) =>
                  handleSelectChange("propertyType", event.target.value)
                }
                className={inputClass(errors.propertyType)}
              >
                <option value="short-term rental">Short-term rental</option>
                <option value="residential">Residential</option>
              </select>
            </FormField>

            <FormField
              id="serviceArea"
              label="Service area"
              error={errors.serviceArea}
              required
            >
              <select
                id="serviceArea"
                value={formData.serviceArea}
                onChange={(event) =>
                  handleSelectChange("serviceArea", event.target.value)
                }
                className={inputClass(errors.serviceArea)}
              >
                <option value="Franklin">Franklin</option>
                <option value="Highlands">Highlands</option>
                <option value="Cashiers">Cashiers</option>
              </select>
            </FormField>
          </div>

          <fieldset className="mt-7">
            <legend className="text-sm font-semibold text-slate-900">
              Optional add-ons
            </legend>
            <p className="mt-1 text-xs text-slate-500">
              Select any that apply. Final scope is confirmed on your official quote.
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {QUOTE_FORM_ADD_ONS_ORDER.map((addOn) => (
                <label
                  key={addOn}
                  className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 transition hover:border-emerald-300 hover:bg-emerald-50/40"
                >
                  <input
                    type="checkbox"
                    checked={formData.addOns.includes(addOn)}
                    onChange={() => toggleAddOn(addOn)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <span>{ADD_ON_SHORT_LABELS[addOn]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <FormField
              id="name"
              label="Full name"
              error={errors.name}
              required
            >
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(event) => handleTextChange("name", event.target.value)}
                className={inputClass(errors.name)}
                autoComplete="name"
                placeholder="Your name"
              />
            </FormField>

            <FormField id="email" label="Email" error={errors.email} required>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(event) => handleTextChange("email", event.target.value)}
                className={inputClass(errors.email)}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </FormField>

            <FormField
              id="phone"
              label="Phone"
              hint="We may text you about your quote."
              error={errors.phone}
              required
            >
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(event) => handleTextChange("phone", event.target.value)}
                className={inputClass(errors.phone)}
                autoComplete="tel"
                placeholder="(704) 555-0100"
              />
            </FormField>
          </div>

          <div className="mt-8 space-y-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-emerald-400 sm:w-auto"
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                    aria-hidden
                  />
                  Working…
                </span>
              ) : (
                "See my estimate"
              )}
            </button>
            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="min-h-[1.25rem] text-sm"
            >
              {submitSuccess ? (
                <p className="text-emerald-700">{submitSuccess}</p>
              ) : null}
              {submitError ? <p className="text-rose-700">{submitError}</p> : null}
            </div>
          </div>
        </form>

        <aside
          ref={estimatePanelRef}
          tabIndex={-1}
          className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm outline-none ring-emerald-600/25 focus-visible:ring-2 sm:p-8 lg:sticky lg:top-24"
          aria-label="Estimate summary"
        >
          <h3 className="text-xl font-bold tracking-tight">Your estimate</h3>
          <p className="mt-2 text-sm text-slate-600">
            After you submit, you&apos;ll see an itemized breakdown and a typical price
            range. Nothing is booked until you approve a written quote.
          </p>

          <div className="mt-6 rounded-xl bg-gradient-to-b from-slate-50 to-white p-1 ring-1 ring-slate-200/80">
            <div className="rounded-lg bg-white/80 px-4 py-4 sm:px-5">
              {quoteResult ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Typical range
                    </p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">
                      ${quoteResult.rangeLow.toFixed(0)} – $
                      {quoteResult.rangeHigh.toFixed(0)}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Midpoint:{" "}
                      <span className="font-semibold text-slate-900">
                        ${quoteResult.estimatedPrice.toFixed(2)}
                      </span>
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      How we calculated it
                    </p>
                    <ul className="mt-2 space-y-2 text-sm text-slate-700">
                      {quoteResult.lineItems.map((row) => (
                        <li
                          key={row.id}
                          className="flex gap-3 justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0"
                        >
                          <span className="text-slate-600">{row.label}</span>
                          <span className="shrink-0 font-medium tabular-nums text-slate-900">
                            {row.amount < 0 ? "−" : ""}$
                            {Math.abs(row.amount).toFixed(2)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Complete the form and tap{" "}
                  <span className="font-medium text-slate-700">See my estimate</span>{" "}
                  to see your breakdown.
                </p>
              )}
            </div>
          </div>

          <div
            className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/90 p-4 text-sm leading-6 text-amber-950"
            role="note"
          >
            <p className="font-semibold text-amber-950">Important — estimates only</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-amber-700">
              <li>
                This calculator gives a <strong>non-binding estimate</strong> from the
                information you provide. It is not an invoice or a guarantee of final
                cost.
              </li>
              <li>
                Actual pricing depends on property condition, access, pets, special
                requests, and scope confirmed on site or by photos when needed.
              </li>
              <li>
                We will provide a <strong>final written quote</strong> and your
                approval before any paid work begins. No surprises are our goal.
              </li>
              <li>
                Taxes, supplies included in service quotes, and recurrence discounts
                (if any) will be spelled out in your official quote.
              </li>
            </ul>
          </div>

        </aside>
      </div>
    </section>
  );
}

function FormField({
  id,
  label,
  hint,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-800">
        {label}
        {required ? " *" : ""}
      </label>
      {hint ? <p className="mb-1 text-xs text-slate-500">{hint}</p> : null}
      {children}
      {error ? <p className="mt-1 text-xs text-rose-700">{error}</p> : null}
    </div>
  );
}

function inputClass(error?: string): string {
  return [
    "w-full min-h-11 rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition",
    "focus:border-emerald-500 focus:ring-2 focus:ring-emerald-600/20",
    error ? "border-rose-400" : "border-slate-300",
  ].join(" ");
}

function validateForm(formData: QuoteFormData): QuoteErrors {
  const nextErrors: QuoteErrors = {};

  if (formData.bedrooms < 0) {
    nextErrors.bedrooms = "Bedrooms must be zero or greater.";
  }
  if (formData.bathrooms < 0) {
    nextErrors.bathrooms = "Bathrooms must be zero or greater.";
  }
  if (formData.squareFootage < 100) {
    nextErrors.squareFootage = "Square footage must be at least 100.";
  }

  if (!formData.name.trim()) {
    nextErrors.name = "Name is required.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
    nextErrors.email = "Please enter a valid email address.";
  }
  if (!/^\+?[0-9()\-\s]{10,}$/.test(formData.phone.trim())) {
    nextErrors.phone = "Please enter a valid phone number.";
  }

  return nextErrors;
}
