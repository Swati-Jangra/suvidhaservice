import { NextResponse } from "next/server";
import { parseFormData, saveSubmission } from "@/lib/submissions";

export async function POST(request) {
  const data = parseFormData(await request.formData());
  const record = await saveSubmission("career", data);
  return NextResponse.json({ ok: true, message: "Application received.", id: record.id });
}
