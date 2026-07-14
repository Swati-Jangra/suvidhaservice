export async function saveSubmission(type, payload) {
  // In production, integrate with email service or database
  // For now, return success - data would be sent via email notification
  const record = {
    id: crypto.randomUUID(),
    type,
    payload,
    createdAt: new Date().toISOString()
  };
  
  // TODO: Integrate with email service (Resend, SendGrid, etc.)
  // Example: await sendEmail(type, payload);
  
  return record;
}

export function parseFormData(formData) {
  return Object.fromEntries(
    [...formData.entries()].map(([key, value]) => [
      key,
      typeof value === "string" ? value : { name: value.name, size: value.size, type: value.type }
    ])
  );
}
