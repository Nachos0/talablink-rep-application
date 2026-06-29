import { NextResponse } from "next/server";
import { applicationSchema } from "@/lib/application";

export async function POST(request: Request) {
  const nativeForm = !request.headers.get("content-type")?.includes("application/json");
  const reply = (status: "success" | "invalid" | "error", body: object, code = 200) =>
    nativeForm
      ? new Response(null, { status: 303, headers: { Location: `/?application=${status}#apply` } })
      : NextResponse.json(body, { status: code });

  try {
    const body: unknown = nativeForm ? await formBody(request) : await request.json();
    const result = applicationSchema.safeParse(body);

    if (!result.success) {
      return reply("invalid", { error: "البيانات المرسلة غير مكتملة." }, 400);
    }

    const { website, ...application } = result.data;
    if (website) return reply("success", { success: true });

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("GOOGLE_SHEETS_WEBHOOK_URL is not configured");
      return reply("error", { error: "خدمة استقبال الطلبات غير مهيأة حالياً." }, 500);
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ submittedAt: new Date().toISOString(), ...application }),
      cache: "no-store",
    });

    const webhookResult = await response.json().catch(() => null);
    if (!response.ok || webhookResult?.ok !== true) throw new Error(`Webhook rejected submission (${response.status})`);
    return reply("success", { success: true });
  } catch (error) {
    console.error("Application submission failed", error);
    return reply("error", { error: "تعذر إرسال الطلب." }, 500);
  }
}

async function formBody(request: Request) {
  const form = await request.formData();
  return {
    ...Object.fromEntries(form),
    niches: form.getAll("niches"),
    agreeCommission: form.has("agreeCommission"),
    agreePayment: form.has("agreePayment"),
    agreeNoMoney: form.has("agreeNoMoney"),
    agreeLeadRules: form.has("agreeLeadRules"),
  };
}
