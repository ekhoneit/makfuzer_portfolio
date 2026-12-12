"use server";

import { updateTag } from "next/cache";
import { TAGS } from "@/lib/server/admin-data";
import { prisma } from "@/lib/server/db";
import { clientIp, isRateLimited, recordHit } from "@/lib/server/rate-limit";
import { contactSchema } from "@/lib/validators";

export type ContactState = { ok?: boolean; error?: string };

export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    organization: formData.get("organization") ?? "",
    topic: formData.get("topic") ?? "General",
    body: formData.get("body"),
    website: formData.get("website") ?? "",
  });
  if (!parsed.success) {
    // Honeypot filled → pretend success so bots learn nothing.
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return { ok: true };
    return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  try {
    const key = `contact:${await clientIp()}`;
    if (await isRateLimited(key, 3, 60 * 60 * 1000)) {
      return { error: "You've sent a few messages already — please try again later." };
    }
    await recordHit(key);
    const { name, email, phone, organization, topic, body } = parsed.data;
    await prisma.message.create({ data: { name, email, phone, company: organization, topic, body } });
    updateTag(TAGS.messages); // new message shows in the admin inbox/badge immediately
    return { ok: true };
  } catch (err) {
    console.error("[contact]", err);
    return { error: "Couldn't send right now. Please email directly." };
  }
}
