import type { FieldDef, QuickToggle } from "@/components/admin/CrudList";
import type { Kind } from "./kinds";
import { ICON_KEYS } from "./icons";
import { ACHIEVEMENT_KINDS, INSIGHT_KINDS } from "./validators";

export type SectionConfig = {
  slug: string;
  kind: Kind;
  title: string;
  desc: string;
  addLabel: string;
  titleKey: string;
  subtitleKeys?: string[];
  thumbKey?: string;
  quickToggles?: QuickToggle[];
  fields: FieldDef[];
};

const order: FieldDef = { name: "order", label: "Order", type: "number", hint: "lower = first" };

/** Every list-type section of the admin panel, keyed by URL slug. */
export const SECTIONS: SectionConfig[] = [
  {
    slug: "stats",
    kind: "stat",
    title: "Highlight numbers",
    desc: "The big numbers under the hero. Four looks best.",
    addLabel: "Add number",
    titleKey: "value",
    subtitleKeys: ["label"],
    fields: [
      { name: "value", label: "Value", placeholder: "10+" },
      { name: "label", label: "Label", placeholder: "Years in digital business" },
      order,
    ],
  },
  {
    slug: "journey",
    kind: "milestone",
    title: "Career journey",
    desc: "The timeline from digital marketer to Managing Director. Newest first (order 0 at the top).",
    addLabel: "Add milestone",
    titleKey: "title",
    subtitleKeys: ["year", "organization"],
    quickToggles: [{ field: "highlight", kind: "star", label: "Highlight milestone" }],
    fields: [
      { name: "title", label: "Role / milestone", placeholder: "Managing Director" },
      { name: "organization", label: "Organization", placeholder: "ekhone.com" },
      { name: "year", label: "Year / period", placeholder: "2020 — Present" },
      order,
      { name: "description", label: "Description", type: "textarea" },
      { name: "highlight", label: "Highlight", type: "toggle", placeholder: "Highlight with a gold star" },
    ],
  },
  {
    slug: "expertise",
    kind: "expertise",
    title: "Expertise",
    desc: "Areas of leadership and skill, shown as numbered cards.",
    addLabel: "Add expertise",
    titleKey: "title",
    subtitleKeys: ["icon"],
    fields: [
      { name: "title", label: "Title", placeholder: "Brand Building" },
      { name: "icon", label: "Icon", type: "select", options: ICON_KEYS },
      { name: "description", label: "Description", type: "textarea" },
      order,
    ],
  },
  {
    slug: "ventures",
    kind: "venture",
    title: "Ventures",
    desc: "Companies founded or led. Featured ones get the large flagship card.",
    addLabel: "Add venture",
    titleKey: "name",
    subtitleKeys: ["role", "period"],
    thumbKey: "logo",
    quickToggles: [{ field: "featured", kind: "star", label: "Feature as flagship" }],
    fields: [
      { name: "name", label: "Company name", placeholder: "ekhone.com" },
      { name: "role", label: "Role", placeholder: "Founder & Managing Director" },
      { name: "period", label: "Period", placeholder: "2019 — Present" },
      { name: "url", label: "Website", placeholder: "https://…" },
      { name: "logo", label: "Logo", type: "image", folder: "ventures", wide: true, hint: "optional" },
      { name: "description", label: "Description", type: "textarea" },
      order,
      { name: "featured", label: "Featured", type: "toggle", placeholder: "Show as flagship (large card)" },
    ],
  },
  {
    slug: "recognition",
    kind: "achievement",
    title: "Recognition",
    desc: "Awards, speaking engagements, media features and certifications.",
    addLabel: "Add recognition",
    titleKey: "title",
    subtitleKeys: ["kind", "issuer", "year"],
    fields: [
      { name: "title", label: "Title", placeholder: "Entrepreneur of the Year" },
      { name: "kind", label: "Type", type: "select", options: ACHIEVEMENT_KINDS },
      { name: "issuer", label: "Issuer / event / publication" },
      { name: "year", label: "Year", placeholder: "2025" },
      { name: "url", label: "Link", placeholder: "https://… (optional)", wide: true },
      { name: "description", label: "Description", type: "textarea" },
      order,
    ],
  },
  {
    slug: "testimonials",
    kind: "testimonial",
    title: "Testimonials",
    desc: "Words from partners, clients and colleagues. Hidden ones are not shown.",
    addLabel: "Add testimonial",
    titleKey: "name",
    subtitleKeys: ["position", "company"],
    thumbKey: "avatar",
    quickToggles: [{ field: "published", kind: "visibility", label: "Show / hide" }],
    fields: [
      { name: "name", label: "Name" },
      { name: "position", label: "Position" },
      { name: "company", label: "Company" },
      order,
      { name: "quote", label: "Quote", type: "textarea" },
      { name: "avatar", label: "Photo", type: "image", folder: "testimonials", wide: true, hint: "optional" },
      { name: "published", label: "Published", type: "toggle", placeholder: "Published", defaultValue: true },
    ],
  },
  {
    slug: "insights",
    kind: "insight",
    title: "Insights & media",
    desc: "Articles, interviews, talks and podcasts — each card can link to the original.",
    addLabel: "Add insight",
    titleKey: "title",
    subtitleKeys: ["kind", "source", "date"],
    thumbKey: "cover",
    quickToggles: [{ field: "published", kind: "visibility", label: "Show / hide" }],
    fields: [
      { name: "title", label: "Title", wide: true },
      { name: "kind", label: "Type", type: "select", options: INSIGHT_KINDS },
      { name: "source", label: "Source / publication", placeholder: "LinkedIn" },
      { name: "date", label: "Date", placeholder: "March 2026" },
      { name: "url", label: "Link", placeholder: "https://…" },
      { name: "excerpt", label: "Short summary", type: "textarea" },
      { name: "cover", label: "Cover image", type: "image", folder: "insights", wide: true, hint: "optional · 16:9 works best" },
      order,
      { name: "published", label: "Published", type: "toggle", placeholder: "Published", defaultValue: true },
    ],
  },
  {
    slug: "clients",
    kind: "client",
    title: "Clients & partners",
    desc: "The scrolling “Trusted by” strip. Without a logo, the name is shown.",
    addLabel: "Add client",
    titleKey: "name",
    subtitleKeys: ["url"],
    thumbKey: "logo",
    fields: [
      { name: "name", label: "Name" },
      { name: "url", label: "Website", placeholder: "https://… (optional)" },
      { name: "logo", label: "Logo", type: "image", folder: "clients", wide: true, hint: "optional · transparent PNG works best" },
      order,
    ],
  },
];

export const sectionBySlug = (slug: string) => SECTIONS.find((s) => s.slug === slug);
