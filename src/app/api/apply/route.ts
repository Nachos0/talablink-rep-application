import { NextResponse } from "next/server";
import { applicationSchema } from "@/lib/application";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const result = applicationSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "البيانات المرسلة غير مكتملة." }, { status: 400 });
    }

    const { website, ...application } = result.data;
    if (website) return NextResponse.json({ success: true });

    const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("GOOGLE_SHEETS_WEBHOOK_URL is not configured");
      return NextResponse.json({ error: "خدمة استقبال الطلبات غير مهيأة حالياً." }, { status: 500 });
    }

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ submittedAt: new Date().toISOString(), ...application }),
      cache: "no-store",
    });

    const webhookResult = await response.json().catch(() => null);
    if (!response.ok || webhookResult?.ok !== true) throw new Error(`Webhook rejected submission (${response.status})`);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Application submission failed", error);
    return NextResponse.json({ error: "تعذر إرسال الطلب." }, { status: 500 });
  }
}
