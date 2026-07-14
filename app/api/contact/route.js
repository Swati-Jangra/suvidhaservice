import { NextResponse } from "next/server";
import { parseFormData, saveSubmission } from "@/lib/submissions";

export async function POST(request) {
  const data = parseFormData(await request.formData());
  const record = await saveSubmission("contact", data);
  return NextResponse.json({ ok: true, message: "Contact enquiry received.", id: record.id });
}
