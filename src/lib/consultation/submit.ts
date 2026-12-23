// إرسال طلب الاستشارة عبر Netlify Forms.
//
// Netlify يكتشف النموذج من الملف الثابت public/__forms.html وقت النشر، ثم يستقبل
// الإرسال على نفس المسار. أسماء الحقول هنا يجب أن تطابق الملف حرفياً.
// لا تسجّل البيانات الشخصية في الـ console ولا تخزّنها في المتصفح.

import type { Locale } from "@/i18n/types";
import { buildConsultationEmailSubject } from "@/lib/consultation/email";
import type {
  ConsultationFormState,
  ConsultationPayload,
  SubmitResult,
} from "@/lib/consultation/types";

export const FORM_NAME = "consultation";
export const HONEYPOT_FIELD = "bot-field";
const FORM_ENDPOINT = "/__forms.html";
const TIMEOUT_MS = 15000;

const emptyToNull = (value: string): string | null => {
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
};

export function buildConsultationPayload(
  form: ConsultationFormState,
  locale: Locale,
): ConsultationPayload {
  const phoneNumber = emptyToNull(form.phone);

  return {
    fullName: form.fullName.trim(),
    company: emptyToNull(form.company),
    email: form.email.trim(),
    phone: phoneNumber ? `${form.phoneCode} ${phoneNumber}` : null,
    preferredContactMethod: form.contactMethod || null,

    services: form.services,
    otherServiceDescription: form.services.includes("other")
      ? emptyToNull(form.otherDescription)
      : null,
    projectDescription: form.goal.trim(),
    // تُتحقق من وجودها قبل الإرسال في خطوة التحقق.
    projectStage: form.stage as ConsultationPayload["projectStage"],
    expectedStart: form.startTiming || null,
    estimatedBudget: form.budget || null,
    additionalNotes: emptyToNull(form.notes),

    submissionLanguage: locale,
    submittedAt: new Date().toISOString(),
  };
}

export async function submitConsultationRequest(
  payload: ConsultationPayload,
  honeypot: string,
): Promise<SubmitResult> {
  const body = new URLSearchParams({
    "form-name": FORM_NAME,
    [HONEYPOT_FIELD]: honeypot,
    subject: buildConsultationEmailSubject(payload),
    // اسم الحقل "email" يجعل الرد على إشعار Netlify يذهب لمقدّم الطلب.
    email: payload.email,
    fullName: payload.fullName,
    company: payload.company ?? "",
    phone: payload.phone ?? "",
    preferredContactMethod: payload.preferredContactMethod ?? "",
    services: payload.services.join(", "),
    otherServiceDescription: payload.otherServiceDescription ?? "",
    projectDescription: payload.projectDescription,
    projectStage: payload.projectStage,
    expectedStart: payload.expectedStart ?? "",
    estimatedBudget: payload.estimatedBudget ?? "",
    additionalNotes: payload.additionalNotes ?? "",
    language: payload.submissionLanguage,
    consent: "yes",
    submittedAt: payload.submittedAt,
  });

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return response.ok ? { ok: true } : { ok: false };
  } catch {
    return { ok: false };
  }
}
