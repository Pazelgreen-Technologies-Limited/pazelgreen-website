type UserLabelSource = { name?: string | null; email?: string | null } | null | undefined;

/** Give CMS users a readable label while keeping their email as a reliable fallback. */
export function userDisplayLabel(user: UserLabelSource) {
  const name = typeof user?.name === "string" ? user.name.trim() : "";
  const email = typeof user?.email === "string" ? user.email.trim() : "";
  if (name && email) return `${name} (${email})`;
  return name || email || "Unnamed user";
}

export function formerUserLabel(id: string | number) {
  return `Former user (ID ${id})`;
}

export function unknownRecordLabel(id: string | number) {
  return `Unavailable record (ID ${id})`;
}
