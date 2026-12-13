export type NotificationKind = "enrollment" | "proposal" | "contact" | "digest";

export interface NotifyPayload {
  kind: NotificationKind;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  courseOrService?: string;
  classFormat?: string;
  paymentOption?: string;
  message?: string;
  page?: string;
}

/**
 * Fires an automated Gmail SMTP notification (Admin alert + Student/Client receipt)
 * via /api/notify without blocking form confirmation UX if SMTP is not yet configured.
 */
export async function sendFormNotification(
  payload: NotifyPayload
): Promise<boolean> {
  try {
    const res = await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { sent?: boolean };
    return Boolean(json.sent);
  } catch {
    return false;
  }
}
