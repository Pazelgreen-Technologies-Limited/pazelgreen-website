import type { CollectionConfig, PayloadRequest } from "payload";
import { adminOnly, nobody } from "./access";
import { formerUserLabel, userDisplayLabel } from "./user-label";

export const AuditEvents: CollectionConfig = {
  slug: "audit-events",
  admin: { useAsTitle: "action", group: "Administration", defaultColumns: ["action", "actorDisplay", "subjectDisplay", "occurredAt"] },
  access: { create: nobody, read: adminOnly, update: nobody, delete: nobody },
  fields: [
    { name: "action", type: "text", required: true },
    { name: "subject", type: "text", required: true, admin: { hidden: true } },
    { name: "subjectDisplay", type: "text", label: "Subject", required: true, admin: { readOnly: true } },
    { name: "actor", type: "text", required: true, admin: { hidden: true } },
    { name: "actorDisplay", type: "text", label: "Actor", required: true, admin: { readOnly: true } },
    { name: "occurredAt", type: "date", required: true },
  ],
};

export async function audit(req: PayloadRequest, action: string, subject: string, subjectDisplay?: string) {
  const [collection, rawID] = subject.split(":", 2);
  let readableSubject = subjectDisplay;
  if (!readableSubject && collection === "users" && rawID) {
    try {
      const user = await req.payload.findByID({ collection: "users", id: rawID, overrideAccess: true, depth: 0, req });
      readableSubject = userDisplayLabel(user);
    } catch {
      readableSubject = formerUserLabel(rawID);
    }
  }
  if (!readableSubject) {
    const subjectNames: Record<string, string> = {
      globals: "Website settings", posts: "Blog post", categories: "Blog category", media: "Media item",
      jobs: "Job advert", faqs: "FAQ", announcements: "Announcement", "legal-pages": "Legal page",
      invitations: "Invitation", applications: "Application",
    };
    readableSubject = subjectNames[collection] ?? "CMS record";
  }
  await req.payload.create({
    collection: "audit-events", overrideAccess: true, req,
    data: {
      action, subject, subjectDisplay: readableSubject,
      actor: String(req.user?.id ?? "system"),
      actorDisplay: req.user ? `${userDisplayLabel(req.user)} (${req.user.role})` : "System",
      occurredAt: new Date().toISOString(),
    },
  });
}
