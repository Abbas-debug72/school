"use server";

import { headers } from "next/headers";
import { isEmail, isHoneypotFilled, sanitize } from "@/lib/validate";

export type ApplyState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Record<string, string>;
};

const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 4) return true;
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

export async function requestAdmission(
  _prevState: ApplyState,
  formData: FormData
): Promise<ApplyState> {
  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Too many requests. Please try again in a few minutes.",
    };
  }

  const parentName = sanitize(formData.get("parentName")?.toString() ?? "");
  const email = sanitize(formData.get("email")?.toString() ?? "");
  const studentName = sanitize(formData.get("studentName")?.toString() ?? "");
  const division = sanitize(formData.get("division")?.toString() ?? "");
  const message = sanitize(formData.get("message")?.toString() ?? "");
  const honeypot = formData.get("company")?.toString() ?? "";

  if (isHoneypotFilled(honeypot)) {
    return { status: "success" };
  }

  const fieldErrors: Record<string, string> = {};
  if (parentName.length < 2 || parentName.length > 80) {
    fieldErrors.parentName = "Please enter the parent or guardian name.";
  }
  if (email.length > 254 || !isEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (studentName.length < 2 || studentName.length > 80) {
    fieldErrors.studentName = "Please enter the student's name.";
  }
  if (!["Lower School", "Middle School", "Upper School"].includes(division)) {
    fieldErrors.division = "Please choose a division.";
  }
  if (message.length > 500) {
    fieldErrors.message = "Message must be under 500 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      fieldErrors,
    };
  }

  // Demo: no persistence. A production build would route this to the
  // admissions office and send a confirmation.
  return { status: "success" };
}
