import { z } from "zod";
import { ICON_KEYS } from "./icons";

const trimmed = (max: number) => z.string().trim().max(max);
const required = (max: number) => z.string().trim().min(1, "Required").max(max);
const order = z.coerce.number().int().min(0).max(9999);
const bool = z.coerce.boolean();

/** Only http(s) URLs — blocks javascript:, data: etc. */
export const safeUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === "https:" || u.protocol === "http:";
    } catch {
      return false;
    }
  }, "Must be a valid http(s) URL");

/** Empty string, an http(s) URL, or a site-relative path like /images/x.png */
export const optionalUrlOrPath = z
  .string()
  .trim()
  .max(2048)
  .refine(
    (v) => v === "" || /^\/(?!\/)[\w\-./]+$/.test(v) || safeUrl.safeParse(v).success,
    "Must be empty, a /path, or an http(s) URL"
  );

const optionalUrl = z.union([z.literal(""), safeUrl]);

export const ACHIEVEMENT_KINDS = ["Award", "Feature", "Speaking", "Certification"] as const;
export const INSIGHT_KINDS = ["Article", "Interview", "Talk", "Podcast"] as const;
export const CONTACT_TOPICS = ["Partnership", "Consulting", "Speaking", "Media", "General"] as const;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128),
});

export const profileSchema = z.object({
  name: required(120),
  title: required(120),
  company: required(120),
  companyUrl: optionalUrl,
  headline: required(300),
  bio: required(2000),
  story: trimmed(4000),
  quote: trimmed(400),
  location: trimmed(120),
  email: z.string().trim().email().max(254),
  phone: trimmed(40),
  avatar: optionalUrlOrPath,
  bookingUrl: optionalUrl,
  profileUrl: optionalUrl,
  openTo: z.boolean(),
  expertiseTags: z.array(required(60)).max(16),
  socials: z.object({
    linkedin: optionalUrl,
    facebook: optionalUrl,
    twitter: optionalUrl,
    instagram: optionalUrl,
    youtube: optionalUrl,
    website: optionalUrl,
  }),
});

export const statSchema = z.object({ value: required(20), label: required(120), order });

export const milestoneSchema = z.object({
  year: required(20),
  title: required(160),
  organization: trimmed(120),
  description: trimmed(1500),
  highlight: bool,
  order,
});

export const expertiseSchema = z.object({
  title: required(100),
  description: trimmed(600),
  icon: z.enum(ICON_KEYS),
  order,
});

export const ventureSchema = z.object({
  name: required(120),
  role: required(120),
  period: trimmed(60),
  description: trimmed(1500),
  url: optionalUrl,
  logo: optionalUrlOrPath,
  featured: bool,
  order,
});

export const achievementSchema = z.object({
  title: required(200),
  issuer: trimmed(160),
  year: trimmed(20),
  kind: z.enum(ACHIEVEMENT_KINDS),
  description: trimmed(800),
  url: optionalUrl,
  order,
});

export const testimonialSchema = z.object({
  quote: required(1200),
  name: required(100),
  position: trimmed(120),
  company: trimmed(120),
  avatar: optionalUrlOrPath,
  published: bool,
  order,
});

export const insightSchema = z.object({
  title: required(200),
  excerpt: trimmed(600),
  kind: z.enum(INSIGHT_KINDS),
  source: trimmed(120),
  date: trimmed(40),
  url: optionalUrl,
  cover: optionalUrlOrPath,
  published: bool,
  order,
});

export const clientSchema = z.object({
  name: required(100),
  logo: optionalUrlOrPath,
  url: optionalUrl,
  order,
});

export const contactSchema = z.object({
  name: required(100),
  email: z.string().trim().email().max(254),
  phone: trimmed(40),
  organization: trimmed(120),
  topic: z.enum(CONTACT_TOPICS),
  body: z.string().trim().min(10, "Please write at least 10 characters").max(3000),
  website: z.string().max(0).optional(), // honeypot
});

export const idSchema = z.string().min(1).max(40).regex(/^[a-z0-9]+$/i);
