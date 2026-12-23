// سطر موضوع إشعار البريد لطلبات الاستشارة (يُرسل ضمن حقل subject في Netlify Forms).

import type { ConsultationPayload } from "@/lib/consultation/types";

export function buildConsultationEmailSubject(
  payload: Pick<ConsultationPayload, "company" | "fullName">,
): string {
  return `New Consultation Request — ${payload.company ?? payload.fullName}`;
}
