"use client";

import { useEffect, useRef, useState } from "react";
import {
  ADD_ON_SHORT_LABELS,
  calculateQuoteEstimate,
  QUOTE_FORM_ADD_ONS_ORDER,
} from "@/lib/quotePricing";
import type {
  AddOn,
  CleaningFrequency,
  CleaningTime,
  CommercialCondition,
  CommercialFormData,
  CommercialQuotePayload,
  CommercialScope,
  CommercialSpaceType,
  PropertyType,
  QuoteCategory,
  QuoteFormData,
  QuoteRequestPayload,
  ServiceArea,
} from "@/types/quote";
import {
  MAX_PROPERTY_PHOTOS,
  validatePropertyPhoto,
} from "@/lib/propertyPhotoUpload";

/* ─── Shared helpers ─────────────────────────────────────── */

type ImageItem = { file: File; previewUrl: string };

function inputClass(error?: string): string {
  return [
    "w-full min-h-11 rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition",
    "focus:border-gold focus:ring-2 focus:ring-gold/20",
    error ? "border-rose-400" : "border-slate-300",
  ].join(" ");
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

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
        <span>Step {current} of {total}</span>
        <span>{Math.round((current / total) * 100)}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-linear-to-r from-gold-dark to-gold transition-all duration-500 ease-out"
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  );
}

function StepNav({
  canBack,
  onBack,
  onNext,
  nextLabel = "Continue",
  isSubmit,
  isSubmitting,
}: {
  canBack: boolean;
  onBack: () => void;
  onNext?: () => void;
  nextLabel?: string;
  isSubmit?: boolean;
  isSubmitting?: boolean;
}) {
  return (
    <div className="mt-8 flex items-center gap-3">
      {canBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Back
        </button>
      )}
      <button
        type={isSubmit ? "submit" : "button"}
        onClick={!isSubmit ? onNext : undefined}
        disabled={isSubmitting}
        className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-dark disabled:cursor-not-allowed disabled:bg-navy/50 sm:flex-none"
      >
        {isSubmitting ? (
          <span className="inline-flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden />
            Working…
          </span>
        ) : (
          nextLabel
        )}
      </button>
    </div>
  );
}

function ChoiceButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium transition",
        selected
          ? "border-gold bg-gold-50 text-navy shadow-sm"
          : "border-slate-200 bg-white text-slate-700 hover:border-gold-200 hover:bg-gold-50/30",
      ].join(" ")}
    >
      <span
        className={[
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition",
          selected ? "border-gold bg-gold" : "border-slate-300",
        ].join(" ")}
      >
        {selected && (
          <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="currentColor"><path d="M10.28 2.28a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 01-1.06 0L1.72 6.34a.75.75 0 011.06-1.06L4.5 7.003l4.72-4.72a.75.75 0 011.06 0z" /></svg>
        )}
      </span>
      <span>{children}</span>
    </button>
  );
}

/* ─── Category selector ──────────────────────────────────── */

const CATEGORIES: { value: QuoteCategory; label: string; desc: string }[] = [
  { value: "str", label: "Airbnb / Short-Term Rental", desc: "Turnovers, vacation homes, STR cleaning" },
  { value: "residential", label: "Residential", desc: "Primary home, recurring or one-time" },
  { value: "commercial", label: "Commercial / Office", desc: "Offices, retail, professional spaces" },
];

/* ─── Commercial flow constants ──────────────────────────── */

const SPACE_TYPES: { value: CommercialSpaceType; label: string }[] = [
  { value: "office", label: "Professional office" },
  { value: "retail", label: "Retail / boutique" },
  { value: "medical-dental", label: "Medical / dental office" },
  { value: "salon-studio", label: "Salon / studio" },
  { value: "coworking", label: "Coworking space" },
  { value: "other", label: "Other" },
];

const SQFT_RANGES = [
  "Under 1,000",
  "1,000 – 2,500",
  "2,500 – 5,000",
  "5,000 – 10,000",
  "10,000+",
] as const;

const FREQUENCIES: { value: CleaningFrequency; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "3x-week", label: "3× per week" },
  { value: "2x-week", label: "2× per week" },
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Biweekly" },
  { value: "monthly", label: "Monthly" },
  { value: "one-time", label: "One-time" },
];

const CLEANING_TIMES: { value: CleaningTime; label: string }[] = [
  { value: "business-hours", label: "During business hours" },
  { value: "after-hours", label: "After hours" },
  { value: "flexible", label: "Flexible / no preference" },
];

const SCOPE_OPTIONS: { value: CommercialScope; label: string }[] = [
  { value: "floors", label: "Floors (vacuum, mop, sweep)" },
  { value: "restrooms", label: "Restrooms" },
  { value: "trash-recycling", label: "Trash & recycling" },
  { value: "desks-surfaces", label: "Desks & surfaces" },
  { value: "kitchen-breakroom", label: "Kitchen / break room" },
  { value: "windows-interior", label: "Interior windows" },
  { value: "conference-rooms", label: "Conference rooms" },
  { value: "lobby-reception", label: "Lobby / reception" },
];

const CONDITIONS: { value: CommercialCondition; label: string; desc: string }[] = [
  { value: "well-maintained", label: "Well maintained", desc: "Regular cleaning in place, just need a better team" },
  { value: "standard", label: "Standard clean needed", desc: "Hasn't been cleaned professionally recently" },
  { value: "deep-clean-needed", label: "Deep clean needed", desc: "Significant buildup or hasn't been cleaned in a while" },
];

/* ─── Residential/STR validation ─────────────────────────── */

type ResErrors = Partial<Record<keyof QuoteFormData, string>>;

const RES_ERROR_FIELD_ORDER: (keyof QuoteFormData)[] = [
  "bedrooms", "bathrooms", "squareFootage", "propertyType", "serviceArea", "name", "email", "phone",
];

function validateResForm(d: QuoteFormData): ResErrors {
  const e: ResErrors = {};
  if (d.bedrooms < 0) e.bedrooms = "Bedrooms must be zero or greater.";
  if (d.bathrooms < 0) e.bathrooms = "Bathrooms must be zero or greater.";
  if (d.squareFootage < 100) e.squareFootage = "Square footage must be at least 100.";
  if (!d.name.trim()) e.name = "Name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Please enter a valid email address.";
  if (!/^\+?[0-9()\-\s]{10,}$/.test(d.phone.trim())) e.phone = "Please enter a valid phone number.";
  return e;
}

function scrollToFirstResError(errors: ResErrors) {
  for (const key of RES_ERROR_FIELD_ORDER) {
    if (!errors[key]) continue;
    const el = document.getElementById(String(key));
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    if (el instanceof HTMLElement) el.focus({ preventScroll: true });
    break;
  }
}

/* ─── Commercial validation ──────────────────────────────── */

type ComErrors = Partial<Record<string, string>>;

function validateComStep(step: number, d: CommercialFormData): ComErrors {
  const e: ComErrors = {};
  if (step === 1) {
    if (!d.spaceType) e.spaceType = "Please select a space type.";
    if (!d.sqft) e.sqft = "Please select a size range.";
  }
  if (step === 2) {
    if (!d.frequency) e.frequency = "Please select a frequency.";
    if (!d.cleaningTime) e.cleaningTime = "Please select a preferred time.";
    if (d.scope.length === 0) e.scope = "Select at least one scope item.";
  }
  if (step === 3) {
    if (!d.condition) e.condition = "Please select a condition.";
  }
  if (step === 4) {
    if (!d.name.trim()) e.name = "Name is required.";
    if (!/^\+?[0-9()\-\s]{10,}$/.test(d.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Please enter a valid email address.";
  }
  return e;
}

/* ─── Main component ─────────────────────────────────────── */

export function QuoteForm() {
  const estimatePanelRef = useRef<HTMLElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [category, setCategory] = useState<QuoteCategory | null>(null);

  // Residential / STR state
  const [resStep, setResStep] = useState(1);
  const [formData, setFormData] = useState<QuoteFormData>({
    bedrooms: 1, bathrooms: 1, squareFootage: 800,
    propertyType: "residential", serviceArea: "Franklin",
    addOns: [], name: "", email: "", phone: "",
  });
  const [resErrors, setResErrors] = useState<ResErrors>({});
  const [quoteResult, setQuoteResult] = useState<ReturnType<typeof calculateQuoteEstimate> | null>(null);
  const [propertyImages, setPropertyImages] = useState<ImageItem[]>([]);
  const [photoError, setPhotoError] = useState("");

  // Commercial state
  const [comStep, setComStep] = useState(1);
  const [comData, setComData] = useState<CommercialFormData>({
    spaceType: "" as CommercialSpaceType,
    sqft: "",
    frequency: "" as CleaningFrequency,
    cleaningTime: "" as CleaningTime,
    scope: [],
    condition: "" as CommercialCondition,
    name: "", phone: "", email: "", location: "Franklin",
  });
  const [comErrors, setComErrors] = useState<ComErrors>({});

  // Shared submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    return () => { propertyImages.forEach((i) => URL.revokeObjectURL(i.previewUrl)); };
  }, [propertyImages]);

  function scrollToTop() {
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* ── Residential helpers ── */

  function handleNumberChange(field: "bedrooms" | "bathrooms" | "squareFootage", value: string) {
    const parsed = Number(value);
    setFormData((prev) => ({ ...prev, [field]: Number.isNaN(parsed) ? 0 : parsed }));
    setResErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleTextChange(field: "name" | "email" | "phone", value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setResErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSelectChange(field: "propertyType" | "serviceArea", value: string) {
    setFormData((prev) => ({ ...prev, [field]: value as PropertyType & ServiceArea }));
    setResErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function toggleAddOn(addOn: AddOn) {
    setFormData((prev) => ({
      ...prev,
      addOns: prev.addOns.includes(addOn) ? prev.addOns.filter((a) => a !== addOn) : [...prev.addOns, addOn],
    }));
  }

  function addPropertyPhotos(fileList: FileList | null) {
    if (!fileList?.length) return;
    let lastError = "";
    setPropertyImages((prev) => {
      const next = [...prev];
      for (const file of Array.from(fileList)) {
        if (next.length >= MAX_PROPERTY_PHOTOS) { lastError = `You can add up to ${MAX_PROPERTY_PHOTOS} photos.`; break; }
        const msg = validatePropertyPhoto(file);
        if (msg) { lastError = msg; continue; }
        next.push({ file, previewUrl: URL.createObjectURL(file) });
      }
      return next;
    });
    setPhotoError(lastError);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removePropertyPhoto(index: number) {
    setPropertyImages((prev) => {
      const item = prev[index];
      if (item) URL.revokeObjectURL(item.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
    setPhotoError("");
  }

  function advanceResStep() {
    if (resStep === 1) {
      const errs = validateResForm({ ...formData, name: "x", email: "x@x.x", phone: "1234567890" });
      if (Object.keys(errs).length) { setResErrors(errs); requestAnimationFrame(() => scrollToFirstResError(errs)); return; }
    }
    setResStep((s) => Math.min(s + 1, 3));
    scrollToTop();
  }

  async function handleResSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(""); setSubmitSuccess("");
    const errs = validateResForm(formData);
    setResErrors(errs);
    if (Object.keys(errs).length) { requestAnimationFrame(() => scrollToFirstResError(errs)); return; }

    const estimate = calculateQuoteEstimate(formData);
    const payload: QuoteRequestPayload = {
      formData, estimate, source: "website_quote_form", submittedAt: new Date().toISOString(),
    };
    setQuoteResult(estimate);
    setIsSubmitting(true);

    try {
      let response: Response;
      if (propertyImages.length > 0) {
        const body = new FormData();
        body.append("payload", JSON.stringify(payload));
        for (const { file } of propertyImages) body.append("images", file);
        response = await fetch("/api/quote", { method: "POST", body });
      } else {
        response = await fetch("/api/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      if (!response.ok) {
        const errBody = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(errBody?.message ?? "Unable to submit quote request.");
      }
      const result = (await response.json()) as { imageCount?: number };
      const photoNote = result.imageCount && result.imageCount > 0
        ? ` We received ${result.imageCount} photo${result.imageCount === 1 ? "" : "s"}.`
        : "";
      setSubmitSuccess(`Thanks — we received your details.${photoNote} We'll follow up shortly to confirm your final quote.`);
    } catch (err) {
      setSubmitError(err instanceof Error && err.message ? err.message : "We couldn't send your request just now. Please call or text us.");
    } finally {
      setIsSubmitting(false);
      requestAnimationFrame(() => { estimatePanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }); });
    }
  }

  /* ── Commercial helpers ── */

  function advanceComStep() {
    const errs = validateComStep(comStep, comData);
    if (Object.keys(errs).length) { setComErrors(errs); return; }
    setComErrors({});
    setComStep((s) => Math.min(s + 1, 4));
    scrollToTop();
  }

  function toggleScope(scope: CommercialScope) {
    setComData((prev) => ({
      ...prev,
      scope: prev.scope.includes(scope) ? prev.scope.filter((s) => s !== scope) : [...prev.scope, scope],
    }));
    setComErrors((prev) => ({ ...prev, scope: undefined }));
  }

  async function handleComSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(""); setSubmitSuccess("");
    const errs = validateComStep(4, comData);
    if (Object.keys(errs).length) { setComErrors(errs); return; }
    setComErrors({});
    setIsSubmitting(true);

    const payload: CommercialQuotePayload = {
      formData: comData, source: "website_commercial_form", submittedAt: new Date().toISOString(),
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const errBody = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(errBody?.message ?? "Unable to submit your request.");
      }
      setSubmitSuccess("We\u2019ll reach out shortly with a custom quote and schedule options. Most businesses hear back within one business day.");
    } catch (err) {
      setSubmitError(err instanceof Error && err.message ? err.message : "We couldn't send your request just now. Please call or text us.");
    } finally {
      setIsSubmitting(false);
      scrollToTop();
    }
  }

  /* ── Reset back to category selection ── */

  function resetToCategory() {
    setCategory(null);
    setResStep(1); setComStep(1);
    setResErrors({}); setComErrors({});
    setSubmitSuccess(""); setSubmitError("");
    setQuoteResult(null);
    scrollToTop();
  }

  /* ── Render ── */

  const isResidentialFlow = category === "residential" || category === "str";
  const totalResSteps = 3;
  const totalComSteps = 4;

  return (
    <section id="quote" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div ref={formTopRef} className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-navy uppercase">Your Price</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <h2 className="font-display text-3xl tracking-tight sm:text-4xl">
            See what your clean costs
          </h2>
          <p className="shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
            Takes 2 min
          </p>
        </div>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          Answer a few quick questions and we&apos;ll show your price range instantly.
          Nothing is booked until you say so.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          {/* ── CATEGORY SELECTION ── */}
          {!category && (
            <div>
              <h3 className="text-lg font-bold text-navy">What type of space?</h3>
              <p className="mt-1 text-sm text-slate-500">This helps us show you the right price.</p>
              <div className="mt-6 grid gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => {
                      setCategory(cat.value);
                      if (cat.value === "str") setFormData((prev) => ({ ...prev, propertyType: "short-term rental" }));
                      if (cat.value === "residential") setFormData((prev) => ({ ...prev, propertyType: "residential" }));
                      scrollToTop();
                    }}
                    className="flex items-start gap-4 rounded-xl border-2 border-slate-200 bg-white px-5 py-4 text-left transition hover:border-gold-200 hover:bg-gold-50/30"
                  >
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-50 text-lg">
                      {cat.value === "str" ? "🏕" : cat.value === "residential" ? "🏡" : "🏢"}
                    </span>
                    <div>
                      <span className="text-sm font-bold text-navy">{cat.label}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{cat.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── RESIDENTIAL / STR FLOW ── */}
          {isResidentialFlow && !submitSuccess && (
            <form onSubmit={handleResSubmit} noValidate aria-busy={isSubmitting}>
              <ProgressBar current={resStep} total={totalResSteps} />

              <button type="button" onClick={resetToCategory} className="mb-6 text-xs font-medium text-slate-400 hover:text-navy">
                ← Change property type
              </button>

              {/* Step 1: Property details */}
              {resStep === 1 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">Property details</h3>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <FormField id="bedrooms" label="Number of bedrooms" hint="Count all sleeping rooms." error={resErrors.bedrooms} required>
                      <input id="bedrooms" type="number" min={0} inputMode="numeric" value={formData.bedrooms}
                        onChange={(e) => handleNumberChange("bedrooms", e.target.value)} className={inputClass(resErrors.bedrooms)} placeholder="e.g. 3" />
                    </FormField>
                    <FormField id="bathrooms" label="Number of bathrooms" hint="Full and half baths all count." error={resErrors.bathrooms} required>
                      <input id="bathrooms" type="number" min={0} inputMode="numeric" value={formData.bathrooms}
                        onChange={(e) => handleNumberChange("bathrooms", e.target.value)} className={inputClass(resErrors.bathrooms)} placeholder="e.g. 2" />
                    </FormField>
                    <FormField id="squareFootage" label="Square footage" hint="Approximate total heated sq ft is fine." error={resErrors.squareFootage} required>
                      <input id="squareFootage" type="number" min={100} step={10} inputMode="numeric" value={formData.squareFootage}
                        onChange={(e) => handleNumberChange("squareFootage", e.target.value)} className={inputClass(resErrors.squareFootage)} placeholder="e.g. 1800" />
                    </FormField>
                    <FormField id="serviceArea" label="Service area" error={resErrors.serviceArea} required>
                      <select id="serviceArea" value={formData.serviceArea}
                        onChange={(e) => handleSelectChange("serviceArea", e.target.value)} className={inputClass(resErrors.serviceArea)}>
                        <option value="Franklin">Franklin</option>
                        <option value="Highlands">Highlands</option>
                        <option value="Cashiers">Cashiers</option>
                      </select>
                    </FormField>
                  </div>
                  <div className="mt-8">
                    <button type="button" onClick={advanceResStep}
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-dark sm:w-auto">
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Add-ons + photos */}
              {resStep === 2 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">Add-ons & photos</h3>
                  <fieldset className="mt-5">
                    <legend className="text-sm font-semibold text-slate-900">Optional add-ons</legend>
                    <p className="mt-1 text-xs text-slate-500">Select any that apply. Final scope confirmed on your official quote.</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {QUOTE_FORM_ADD_ONS_ORDER.map((addOn) => (
                        <label key={addOn}
                          className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 transition hover:border-gold-200 hover:bg-gold-50/40">
                          <input type="checkbox" checked={formData.addOns.includes(addOn)} onChange={() => toggleAddOn(addOn)}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-navy focus:ring-navy/50" />
                          <span>{ADD_ON_SHORT_LABELS[addOn]}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-7">
                    <label htmlFor="property-photos" className="block text-sm font-semibold text-slate-900">
                      Property photos <span className="font-normal text-slate-500">(optional)</span>
                    </label>
                    <p id="property-photos-hint" className="mt-1 text-xs text-slate-500">
                      Upload kitchens, baths, or problem areas. Up to {MAX_PROPERTY_PHOTOS} images, 5 MB each.
                    </p>
                    <input ref={fileInputRef} id="property-photos" type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,.heic,.heif" multiple className="sr-only"
                      aria-describedby="property-photos-hint" onChange={(e) => addPropertyPhotos(e.target.files)} />
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button type="button" onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:border-gold hover:bg-gold-50/50">
                        Add photos
                      </button>
                      {propertyImages.length > 0 && <span className="text-sm text-slate-600">{propertyImages.length} / {MAX_PROPERTY_PHOTOS} selected</span>}
                    </div>
                    {photoError && <p className="mt-2 text-xs text-rose-700" role="alert">{photoError}</p>}
                    {propertyImages.length > 0 && (
                      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                        {propertyImages.map((item, index) => (
                          <li key={`${item.previewUrl}-${index}`} className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.previewUrl} alt="" className="aspect-square w-full object-cover" />
                            <button type="button" onClick={() => removePropertyPhoto(index)}
                              className="absolute right-1 top-1 rounded-full bg-slate-900/80 px-2 py-0.5 text-xs font-medium text-white hover:bg-slate-900"
                              aria-label={`Remove ${item.file.name}`}>Remove</button>
                            <p className="truncate px-1 py-1 text-[10px] text-slate-600">{item.file.name}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <StepNav canBack onBack={() => { setResStep(1); scrollToTop(); }} onNext={() => { setResStep(3); scrollToTop(); }} nextLabel="Continue" />
                </div>
              )}

              {/* Step 3: Contact info */}
              {resStep === 3 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">Your contact info</h3>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <FormField id="name" label="Full name" error={resErrors.name} required>
                      <input id="name" type="text" value={formData.name}
                        onChange={(e) => handleTextChange("name", e.target.value)} className={inputClass(resErrors.name)}
                        autoComplete="name" placeholder="Your name" />
                    </FormField>
                    <FormField id="email" label="Email" error={resErrors.email} required>
                      <input id="email" type="email" value={formData.email}
                        onChange={(e) => handleTextChange("email", e.target.value)} className={inputClass(resErrors.email)}
                        autoComplete="email" placeholder="you@example.com" />
                    </FormField>
                    <FormField id="phone" label="Phone" hint="We may text you about your quote." error={resErrors.phone} required>
                      <input id="phone" type="tel" value={formData.phone}
                        onChange={(e) => handleTextChange("phone", e.target.value)} className={inputClass(resErrors.phone)}
                        autoComplete="tel" placeholder="(704) 555-0100" />
                    </FormField>
                  </div>
                  <StepNav canBack onBack={() => { setResStep(2); scrollToTop(); }} nextLabel="See my price" isSubmit isSubmitting={isSubmitting} />
                </div>
              )}
            </form>
          )}

          {/* ── COMMERCIAL FLOW ── */}
          {category === "commercial" && !submitSuccess && (
            <form onSubmit={handleComSubmit} noValidate aria-busy={isSubmitting}>
              <ProgressBar current={comStep} total={totalComSteps} />

              <button type="button" onClick={resetToCategory} className="mb-6 text-xs font-medium text-slate-400 hover:text-navy">
                ← Change property type
              </button>

              {/* Step 1: Business info */}
              {comStep === 1 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">About your space</h3>
                  <div className="mt-5 space-y-5">
                    <div>
                      <p className="text-sm font-medium text-slate-800">Type of space *</p>
                      {comErrors.spaceType && <p className="mt-1 text-xs text-rose-700">{comErrors.spaceType}</p>}
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {SPACE_TYPES.map((st) => (
                          <ChoiceButton key={st.value} selected={comData.spaceType === st.value}
                            onClick={() => { setComData((p) => ({ ...p, spaceType: st.value })); setComErrors((p) => ({ ...p, spaceType: undefined })); }}>
                            {st.label}
                          </ChoiceButton>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">Approximate square footage *</p>
                      {comErrors.sqft && <p className="mt-1 text-xs text-rose-700">{comErrors.sqft}</p>}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {SQFT_RANGES.map((r) => (
                          <ChoiceButton key={r} selected={comData.sqft === r}
                            onClick={() => { setComData((p) => ({ ...p, sqft: r })); setComErrors((p) => ({ ...p, sqft: undefined })); }}>
                            {r} sq ft
                          </ChoiceButton>
                        ))}
                      </div>
                    </div>
                  </div>
                  <StepNav canBack={false} onBack={() => {}} onNext={advanceComStep} nextLabel="Continue" />
                </div>
              )}

              {/* Step 2: Cleaning needs */}
              {comStep === 2 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">Cleaning needs</h3>
                  <div className="mt-5 space-y-6">
                    <div>
                      <p className="text-sm font-medium text-slate-800">Frequency *</p>
                      {comErrors.frequency && <p className="mt-1 text-xs text-rose-700">{comErrors.frequency}</p>}
                      <div className="mt-3 flex flex-wrap gap-2">
                        {FREQUENCIES.map((f) => (
                          <ChoiceButton key={f.value} selected={comData.frequency === f.value}
                            onClick={() => { setComData((p) => ({ ...p, frequency: f.value })); setComErrors((p) => ({ ...p, frequency: undefined })); }}>
                            {f.label}
                          </ChoiceButton>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">Preferred cleaning time *</p>
                      {comErrors.cleaningTime && <p className="mt-1 text-xs text-rose-700">{comErrors.cleaningTime}</p>}
                      <div className="mt-3 grid gap-2 sm:grid-cols-3">
                        {CLEANING_TIMES.map((t) => (
                          <ChoiceButton key={t.value} selected={comData.cleaningTime === t.value}
                            onClick={() => { setComData((p) => ({ ...p, cleaningTime: t.value })); setComErrors((p) => ({ ...p, cleaningTime: undefined })); }}>
                            {t.label}
                          </ChoiceButton>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">Scope — what needs cleaning? *</p>
                      {comErrors.scope && <p className="mt-1 text-xs text-rose-700">{comErrors.scope}</p>}
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {SCOPE_OPTIONS.map((s) => (
                          <label key={s.value}
                            className="flex cursor-pointer items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 transition hover:border-gold-200 hover:bg-gold-50/40">
                            <input type="checkbox" checked={comData.scope.includes(s.value)} onChange={() => toggleScope(s.value)}
                              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-navy focus:ring-navy/50" />
                            <span>{s.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                  <StepNav canBack onBack={() => { setComStep(1); scrollToTop(); }} onNext={advanceComStep} nextLabel="Continue" />
                </div>
              )}

              {/* Step 3: Condition */}
              {comStep === 3 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">Current condition</h3>
                  <p className="mt-1 text-sm text-slate-500">Helps us estimate scope and send the right team.</p>
                  {comErrors.condition && <p className="mt-2 text-xs text-rose-700">{comErrors.condition}</p>}
                  <div className="mt-5 grid gap-3">
                    {CONDITIONS.map((c) => (
                      <button key={c.value} type="button"
                        onClick={() => { setComData((p) => ({ ...p, condition: c.value })); setComErrors((p) => ({ ...p, condition: undefined })); }}
                        className={[
                          "flex items-start gap-4 rounded-xl border-2 px-5 py-4 text-left transition",
                          comData.condition === c.value
                            ? "border-gold bg-gold-50 shadow-sm"
                            : "border-slate-200 bg-white hover:border-gold-200 hover:bg-gold-50/30",
                        ].join(" ")}>
                        <span className={[
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition",
                          comData.condition === c.value ? "border-gold bg-gold" : "border-slate-300",
                        ].join(" ")}>
                          {comData.condition === c.value && (
                            <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="currentColor"><path d="M10.28 2.28a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 01-1.06 0L1.72 6.34a.75.75 0 011.06-1.06L4.5 7.003l4.72-4.72a.75.75 0 011.06 0z" /></svg>
                          )}
                        </span>
                        <div>
                          <span className="text-sm font-bold text-navy">{c.label}</span>
                          <span className="mt-0.5 block text-xs text-slate-500">{c.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <StepNav canBack onBack={() => { setComStep(2); scrollToTop(); }} onNext={advanceComStep} nextLabel="Continue" />
                </div>
              )}

              {/* Step 4: Contact info */}
              {comStep === 4 && (
                <div>
                  <h3 className="text-lg font-bold text-navy">Your contact info</h3>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <FormField id="com-name" label="Full name" error={comErrors.name} required>
                      <input id="com-name" type="text" value={comData.name}
                        onChange={(e) => { setComData((p) => ({ ...p, name: e.target.value })); setComErrors((p) => ({ ...p, name: undefined })); }}
                        className={inputClass(comErrors.name)} autoComplete="name" placeholder="Your name" />
                    </FormField>
                    <FormField id="com-phone" label="Phone" error={comErrors.phone} required>
                      <input id="com-phone" type="tel" value={comData.phone}
                        onChange={(e) => { setComData((p) => ({ ...p, phone: e.target.value })); setComErrors((p) => ({ ...p, phone: undefined })); }}
                        className={inputClass(comErrors.phone)} autoComplete="tel" placeholder="(704) 555-0100" />
                    </FormField>
                    <FormField id="com-email" label="Email" error={comErrors.email} required>
                      <input id="com-email" type="email" value={comData.email}
                        onChange={(e) => { setComData((p) => ({ ...p, email: e.target.value })); setComErrors((p) => ({ ...p, email: undefined })); }}
                        className={inputClass(comErrors.email)} autoComplete="email" placeholder="you@example.com" />
                    </FormField>
                    <FormField id="com-location" label="Location" required>
                      <select id="com-location" value={comData.location}
                        onChange={(e) => setComData((p) => ({ ...p, location: e.target.value as ServiceArea }))}
                        className={inputClass()}>
                        <option value="Franklin">Franklin</option>
                        <option value="Highlands">Highlands</option>
                        <option value="Cashiers">Cashiers</option>
                      </select>
                    </FormField>
                  </div>
                  <StepNav canBack onBack={() => { setComStep(3); scrollToTop(); }} nextLabel="Request my custom quote" isSubmit isSubmitting={isSubmitting} />
                </div>
              )}
            </form>
          )}

          {/* ── SUCCESS STATE ── */}
          {submitSuccess && (
            <div className="text-center py-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-50">
                <svg className="h-7 w-7 text-gold-dark" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="mt-4 text-lg font-bold text-navy">Request received</p>
              <p className="mt-2 text-sm text-slate-600">{submitSuccess}</p>
              <button type="button" onClick={resetToCategory}
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                Start a new quote
              </button>
            </div>
          )}

          {/* ── ERROR BANNER ── */}
          {submitError && !submitSuccess && (
            <div role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
              {submitError}
            </div>
          )}
        </div>

        {/* ── ESTIMATE SIDEBAR ── */}
        <aside
          ref={estimatePanelRef}
          tabIndex={-1}
          className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm outline-none ring-gold/25 focus-visible:ring-2 sm:p-8 lg:sticky lg:top-24"
          aria-label="Estimate summary"
        >
          {category === "commercial" ? (
            <>
              <h3 className="text-xl font-bold tracking-tight">Custom quote</h3>
              <p className="mt-2 text-sm text-slate-600">
                Commercial spaces vary too much for an instant calculator. Complete
                the form and our team will prepare a custom quote tailored to your
                space, scope, and schedule.
              </p>
              <div className="mt-6 rounded-xl bg-linear-to-b from-gold-50 to-white p-5 ring-1 ring-gold-200/60">
                <p className="text-sm font-semibold text-navy">What to expect</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    We review your details within 1 business day
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    Custom quote with pricing and schedule options
                  </li>
                  <li className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    No obligation — nothing booked until you approve
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <h3 className="text-xl font-bold tracking-tight">Your estimate</h3>
              <p className="mt-2 text-sm text-slate-600">
                After you submit, you&apos;ll see an itemized breakdown and a typical price
                range. Nothing is booked until you approve a written quote.
              </p>

              <div className="mt-6 rounded-xl bg-linear-to-b from-slate-50 to-white p-1 ring-1 ring-slate-200/80">
                <div className="rounded-lg bg-white/80 px-4 py-4 sm:px-5">
                  {quoteResult ? (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Typical range</p>
                        <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">
                          ${quoteResult.rangeLow.toFixed(0)} – ${quoteResult.rangeHigh.toFixed(0)}
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          Midpoint: <span className="font-semibold text-slate-900">${quoteResult.estimatedPrice.toFixed(2)}</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">How we calculated it</p>
                        <ul className="mt-2 space-y-2 text-sm text-slate-700">
                          {quoteResult.lineItems.map((row) => (
                            <li key={row.id} className="flex gap-3 justify-between border-b border-slate-100 pb-2 last:border-0 last:pb-0">
                              <span className="text-slate-600">{row.label}</span>
                              <span className="shrink-0 font-medium tabular-nums text-slate-900">
                                {row.amount < 0 ? "−" : ""}${Math.abs(row.amount).toFixed(2)}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">
                      Complete the form and tap <span className="font-medium text-slate-700">See my price</span> to see your breakdown.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-amber-200/80 bg-amber-50/90 p-4 text-sm leading-6 text-amber-950" role="note">
                <p className="font-semibold text-amber-950">Important — estimates only</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-amber-700">
                  <li>This calculator gives a <strong>non-binding estimate</strong> from the information you provide.</li>
                  <li>Actual pricing depends on property condition, access, pets, and scope confirmed on site.</li>
                  <li>We will provide a <strong>final written quote</strong> and your approval before any paid work begins.</li>
                  <li>Taxes, supplies, and recurrence discounts will be spelled out in your official quote.</li>
                </ul>
              </div>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
