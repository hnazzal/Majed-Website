// تنسيق البريد المستقبلي لطلبات الاستشارة (عنوان المستلم يُضبط على الخادم عند الربط). لا يرسل شيئاً — يُستخدم لاحقاً من
// نقطة نهاية الخادم عند ربط Resend.

import type { ConsultationPayload } from "@/lib/consultation/types";

export function buildConsultationEmailSubject(
  payload: Pick<ConsultationPayload, "company" | "fullName">,
): string {
  return `New Consultation Request — ${payload.company ?? payload.fullName}`;
}
