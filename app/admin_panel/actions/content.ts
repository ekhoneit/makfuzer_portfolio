"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/server/db";
import { requireAdmin } from "@/lib/server/admin";
import {
  achievementSchema,
  clientSchema,
  expertiseSchema,
  idSchema,
  insightSchema,
  milestoneSchema,
  profileSchema,
  statSchema,
  testimonialSchema,
  ventureSchema,
} from "@/lib/validators";
import type { Kind } from "@/lib/kinds";

export type ActionResult = { ok: true; id?: string } | { ok: false; error: string };

type Delegate = {
  create(args: { data: any }): Promise<{ id: string }>;
  update(args: { where: { id: string }; data: any }): Promise<unknown>;
  delete(args: { where: { id: string } }): Promise<unknown>;
  findUniqueOrThrow(args: { where: { id: string } }): Promise<Record<string, unknown>>;
};

/** Every list-type section of the site: its table, validator and toggleable fields. */
const MODELS: Record<Kind, { db: () => Delegate; schema: z.ZodTypeAny; toggles: string[] }> = {
  stat: { db: () => prisma.stat as unknown as Delegate, schema: statSchema, toggles: [] },
  milestone: { db: () => prisma.milestone as unknown as Delegate, schema: milestoneSchema, toggles: ["highlight"] },
  expertise: { db: () => prisma.expertise as unknown as Delegate, schema: expertiseSchema, toggles: [] },
  venture: { db: () => prisma.venture as unknown as Delegate, schema: ventureSchema, toggles: ["featured"] },
  achievement: { db: () => prisma.achievement as unknown as Delegate, schema: achievementSchema, toggles: [] },
  testimonial: { db: () => prisma.testimonial as unknown as Delegate, schema: testimonialSchema, toggles: ["published"] },
  insight: { db: () => prisma.insight as unknown as Delegate, schema: insightSchema, toggles: ["published"] },
  client: { db: () => prisma.client as unknown as Delegate, schema: clientSchema, toggles: [] },
};
const kindSchema = z.enum(Object.keys(MODELS) as [Kind, ...Kind[]]);

function refresh() {
  revalidatePath("/");
  revalidatePath("/admin_panel", "layout");
}

function fail(err: unknown): ActionResult {
  if (err instanceof z.ZodError) {
    const issue = err.issues[0];
    return { ok: false, error: `${issue.path.join(".") || "input"}: ${issue.message}` };
  }
  console.error("[admin action]", err);
  return { ok: false, error: "Something went wrong. Please try again." };
}

/** Wraps every mutation: auth check → validation → write → cache refresh. */
async function guarded(fn: () => Promise<string | void>): Promise<ActionResult> {
  await requireAdmin();
  try {
    const id = await fn();
    refresh();
    return { ok: true, id: id ?? undefined };
  } catch (err) {
    return fail(err);
  }
}

// ─── Profile ────────────────────────────────────────────────────────────
export async function saveProfile(input: unknown) {
  return guarded(async () => {
    const data = profileSchema.parse(input);
    await prisma.profile.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  });
}

// ─── Generic CRUD for list sections ─────────────────────────────────────
export async function saveItem(kind: Kind, id: string | null, input: unknown) {
  return guarded(async () => {
    const m = MODELS[kindSchema.parse(kind)];
    const data = m.schema.parse(input);
    if (id) {
      await m.db().update({ where: { id: idSchema.parse(id) }, data });
      return id;
    }
    return (await m.db().create({ data })).id;
  });
}

export async function deleteItem(kind: Kind, id: string) {
  return guarded(async () => {
    await MODELS[kindSchema.parse(kind)].db().delete({ where: { id: idSchema.parse(id) } });
  });
}

export async function toggleItem(kind: Kind, id: string, field: string) {
  return guarded(async () => {
    const m = MODELS[kindSchema.parse(kind)];
    if (!m.toggles.includes(field)) throw new Error("Field cannot be toggled");
    const where = { id: idSchema.parse(id) };
    const row = await m.db().findUniqueOrThrow({ where });
    await m.db().update({ where, data: { [field]: !row[field] } });
  });
}

// ─── Messages ───────────────────────────────────────────────────────────
export async function setMessageRead(id: string, read: boolean) {
  return guarded(async () => {
    await prisma.message.update({ where: { id: idSchema.parse(id) }, data: { read: Boolean(read) } });
  });
}
export async function deleteMessage(id: string) {
  return guarded(async () => {
    await prisma.message.delete({ where: { id: idSchema.parse(id) } });
  });
}
