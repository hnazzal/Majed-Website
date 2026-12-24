"use client";

// وضع طلب العرض: خطوة واحدة بلا أسئلة ميزانية أو مرحلة مشروع.
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Info } from "lucide-react";
import { EMAIL_PATTERN, Field, inputClass, isValidPhone } from "@/components/consultation/ConsultationForm";
import { HONEYPOT_FIELD, submitDemoRequest } from "@/lib/consultation/submit";
import { CONTACT_EMAIL } from "@/lib/contact";
import { localizeHref } from "@/i18n/paths";
import { productUi } from "@/products/ui";
import type { ProductLink } from "@/products/types";
import type { ConsultationRequestContent, Locale } from "@/i18n/types";

const EMPTY = { product: "", fullName: "", company: "", email: "", phoneCode: "+962", phone: "", requirements: "", consent: false };

// مسودة في ذاكرة الصفحة فقط، تبقى عند تبديل اللغة.
let draft: typeof EMPTY | null = null;

export function DemoRequestForm({
  content: c,
  locale,
  products,
}: {
  content: ConsultationRequestContent;
  locale: Locale;
  products: ProductLink[];
}) {
  const t = productUi[locale].demo;
  const [form, setForm] = useState(() => {
    if (draft) return draft;
    const requested = new URLSearchParams(window.location.search).get("product");
    return { ...EMPTY, product: products.find((p) => p.id === requested)?.id ?? "" };
  });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof EMPTY, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [honeypot, setHoneypot] = useState("");
  const sendingRef = useRef(false);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    draft = status === "sent" ? null : form;
  }, [form, status]);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const update = (key: keyof typeof EMPTY, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const found: typeof errors = {};
    const email = form.email.trim();
    if (!form.product) found.product = t.productError;
    if (!form.fullName.trim()) found.fullName = c.step3.fullName.error;
    if (!form.company.trim()) found.company = t.companyError;
    if (!email) found.email = c.step3.email.errors.required;
    else if (!EMAIL_PATTERN.test(email)) found.email = c.step3.email.errors.invalid;
    if (!isValidPhone(form.phone)) found.phone = c.step3.phone.error;
    if (!form.consent) found.consent = c.step3.consent.error;
    return found;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`demo-${first}`)?.focus();
      return;
    }
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStatus("sending");
    const result = await submitDemoRequest(
      {
        product: form.product,
        productName: products.find((p) => p.id === form.product)?.name ?? form.product,
        fullName: form.fullName,
        company: form.company,
        email: form.email,
        phone: form.phone.trim() ? `${form.phoneCode} ${form.phone.trim()}` : "",
        requirements: form.requirements,
        locale,
      },
      honeypot,
    );
    sendingRef.current = false;
    setStatus(result.ok ? "sent" : "failed");
  };

  const a11y = (key: keyof typeof EMPTY) => ({
    id: `demo-${key}`,
    name: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `demo-${key}-error` : undefined,
    className: `${inputClass} ${errors[key] ? "border-red-600" : "border-border"}`,
  });

  if (status === "sent") {
    return (
      <div className="mx-auto w-full max-w-[880px] rounded-2xl border border-border bg-surface p-8 text-center sm:p-12" role="status">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-tint text-royal">
          <Check size={28} aria-hidden />
        </span>
        <h2 ref={successRef} tabIndex={-1} className="mt-5 text-2xl font-bold text-navy focus:outline-none">
          {c.feedback.successHeading}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-7 text-ink-muted">{c.feedback.successMessage}</p>
        <a href={localizeHref("/", locale)} className="btn btn-primary btn-md mt-8">{c.feedback.backHome}</a>
      </div>
    );
  }

  const text = (key: "fullName" | "company" | "email", label: string, type: string, autoComplete: string) => (
    <Field id={`demo-${key}`} label={label} optionalLabel={c.optionalLabel} error={errors[key]}>
      <input
        {...a11y(key)}
        type={type}
        autoComplete={autoComplete}
        dir={type === "email" ? "ltr" : undefined}
        aria-required="true"
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
      />
    </Field>
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto w-full max-w-[880px] space-y-6 rounded-2xl border border-border bg-surface p-6 sm:p-10"
    >
      <div className="hidden" aria-hidden="true">
        <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <Field id="demo-product" label={t.product} optionalLabel={c.optionalLabel} error={errors.product}>
        <select {...a11y("product")} aria-required="true" value={form.product} onChange={(e) => update("product", e.target.value)}>
          <option value="">{t.productPlaceholder}</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </Field>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {text("fullName", c.step3.fullName.label, "text", "name")}
        {text("company", c.step3.company.label, "text", "organization")}
        {text("email", c.step3.email.label, "email", "email")}
        <Field id="demo-phone" label={c.step3.phone.label} optional optionalLabel={c.optionalLabel} error={errors.phone}>
          <div className="flex gap-2" dir="ltr">
            <select
              aria-label={c.step3.phone.codeLabel}
              name="phoneCode"
              value={form.phoneCode}
              onChange={(e) => update("phoneCode", e.target.value)}
              dir={locale === "ar" ? "rtl" : "ltr"}
              style={{ width: "9.5rem" }}
              className={`${inputClass} shrink-0 border-border px-2`}
            >
              {c.step3.phone.countries.map((country) => (
                <option key={`${country.code}-${country.label}`} value={country.code}>
                  {country.label} ({country.code})
                </option>
              ))}
            </select>
            <input
              {...a11y("phone")}
              type="tel"
              autoComplete="tel-national"
              placeholder={c.step3.phone.placeholder}
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={`${a11y("phone").className} min-w-0 flex-1`}
            />
          </div>
        </Field>
      </div>

      <Field id="demo-requirements" label={t.requirements} optional optionalLabel={c.optionalLabel}>
        <textarea {...a11y("requirements")} rows={4} maxLength={2000} value={form.requirements} onChange={(e) => update("requirements", e.target.value)} />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            id="demo-consent"
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-required="true"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "demo-consent-error" : undefined}
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[var(--color-navy)]"
          />
          <span className="text-sm leading-6 text-ink-muted">{t.consent}</span>
        </label>
        <a href={localizeHref("/privacy", locale)} target="_blank" rel="noopener" className="ms-8 mt-1 inline-block text-sm font-medium text-royal underline underline-offset-4">
          {c.feedback.privacyLink}
        </a>
        <p id="demo-consent-error" className={errors.consent ? "mt-1.5 text-xs text-red-700" : "sr-only"}>{errors.consent}</p>
      </div>

      {status === "failed" && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm leading-6 text-red-800" role="alert">
          <Info size={18} className="mt-0.5 shrink-0" aria-hidden />
          <p>
            {c.feedback.errorMessage}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline" dir="ltr">{CONTACT_EMAIL}</a>
          </p>
        </div>
      )}

      <div className="flex justify-end border-t border-border pt-6">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary btn-md">
          {status === "sending" ? c.feedback.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
