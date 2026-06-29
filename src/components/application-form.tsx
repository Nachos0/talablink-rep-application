"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircleIcon, PaperPlaneTiltIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { applicationSchema, type ApplicationInput } from "@/lib/application";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const salesOptions = ["نعم، عندي خبرة", "خبرة بسيطة", "لا، بس أتعلم بسرعة"];
const timeOptions = ["أقل من ساعة", "1–2 ساعة", "3–4 ساعات", "أكثر من 4 ساعات"];
const messageOptions = ["نعم", "ممكن", "لا"];
const niches = [
  "مطاعم وكافيهات",
  "كوزمتك وعناية",
  "ملابس وإكسسوارات",
  "عطور",
  "أكل بيتي وحلويات",
  "صالونات",
  "غير ذلك",
];
const agreements = [
  ["agreeCommission", "أوافق أن الشغل بالعمولة فقط وليس راتباً ثابتاً."],
  ["agreePayment", "أوافق أن العمولة تُحسب بعد دفع الزبون وتأكيد الإدارة."],
  ["agreeNoMoney", "أوافق أني لا أستلم أي مبلغ من الزبون مباشرة."],
  ["agreeLeadRules", "أوافق أني لا أراسل أي محل قبل تسجيله بالنظام لمنع التكرار."],
] as const;

const fieldClass =
  "h-12 rounded-xl border-input bg-white px-4 text-base shadow-none transition-[border-color,box-shadow] duration-200 focus-visible:border-primary focus-visible:ring-primary/15";

type Status = "idle" | "validation" | "success" | "error";

export function ApplicationForm({ initialStatus = "idle" }: { initialStatus?: Status }) {
  const [status, setStatus] = useState<Status>(initialStatus);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplicationInput>({
    resolver: zodResolver(applicationSchema),
    shouldFocusError: false,
    defaultValues: {
      socialAccount: "",
      website: "",
      niches: [],
      agreeCommission: false,
      agreePayment: false,
      agreeNoMoney: false,
      agreeLeadRules: false,
    },
  });

  const values = useWatch({ control });
  const selectedNiches = values.niches ?? [];
  const validationMessages = [...new Set(Object.values(errors).flatMap((error) =>
    typeof error?.message === "string" ? [error.message] : [],
  ))];

  const submit = handleSubmit(
    async (data) => {
      if (isSubmitting) return;
      setStatus("idle");
      try {
        const response = await fetch("/api/apply", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Request failed");
        setStatus("success");
        reset();
      } catch {
        setStatus("error");
      }
    },
    () => setStatus("validation"),
  );

  const errorFor = (name: keyof ApplicationInput) => {
    const message = errors[name]?.message;
    return typeof message === "string" ? <p className="mt-1.5 text-sm text-destructive">{message}</p> : null;
  };

  return (
    <form action="/api/apply" method="post" onSubmit={submit} noValidate className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="الاسم الكامل" error={errorFor("fullName")}>
          <Input {...register("fullName")} className={fieldClass} autoComplete="name" />
        </Field>
        <Field label="العمر" error={errorFor("age")}>
          <Input {...register("age")} className={fieldClass} inputMode="numeric" />
        </Field>
        <Field label="المحافظة / المدينة" error={errorFor("city")}>
          <Input {...register("city")} className={fieldClass} autoComplete="address-level1" />
        </Field>
        <Field label="رقم واتساب" error={errorFor("whatsapp")}>
          <Input {...register("whatsapp")} className={`${fieldClass} text-left`} dir="ltr" inputMode="tel" autoComplete="tel" />
        </Field>
        <Field label="حساب Instagram أو TikTok إن وجد" error={errorFor("socialAccount")}>
          <Input {...register("socialAccount")} className={fieldClass} dir="auto" />
        </Field>
        <Field label="شنو محافظتك الأقوى للبيع؟" error={errorFor("strongestCity")}>
          <Input {...register("strongestCity")} className={fieldClass} />
        </Field>
        <Field label="هل عندك خبرة بالمبيعات؟" error={errorFor("salesExperience")}>
          <NativeSelect {...register("salesExperience")} options={salesOptions} />
        </Field>
        <Field label="شكد تگدر تخصص وقت يومياً؟" error={errorFor("dailyTime")}>
          <NativeSelect {...register("dailyTime")} options={timeOptions} />
        </Field>
        <Field label="تگدر تراسل 30 صفحة أو محل باليوم؟" error={errorFor("canMessage30")} className="md:col-span-2">
          <NativeSelect {...register("canMessage30")} options={messageOptions} />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">شنو أكثر نوع بزنس تعرف تتعامل وياه؟</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {niches.map((niche) => {
            const checked = selectedNiches.includes(niche);
            return (
              <label key={niche} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border bg-white px-4 py-3 text-sm transition-colors hover:border-primary/40">
                <Checkbox
                  name="niches"
                  value={niche}
                  checked={checked}
                  onCheckedChange={(value) =>
                    setValue("niches", value ? [...selectedNiches, niche] : selectedNiches.filter((item) => item !== niche), {
                      shouldValidate: true,
                    })
                  }
                />
                {niche}
              </label>
            );
          })}
        </div>
        {errorFor("niches")}
      </fieldset>

      <Field label="اكتب رسالة قصيرة تقنع بيها محل يشترك بكتالوگ طلبات بـ 35 ألف دينار" error={errorFor("salesMessage")}>
        <Textarea {...register("salesMessage")} className="min-h-32 rounded-xl border-input bg-white p-4 text-base focus-visible:border-primary focus-visible:ring-primary/15" />
      </Field>

      <Field label="ليش تريد تنضم كمندوب؟" error={errorFor("whyJoin")}>
        <Textarea {...register("whyJoin")} className="min-h-28 rounded-xl border-input bg-white p-4 text-base focus-visible:border-primary focus-visible:ring-primary/15" />
      </Field>

      <fieldset className="space-y-2.5 rounded-2xl border bg-secondary/45 p-4 sm:p-5">
        <legend className="px-2 text-sm font-bold">تأكيد القواعد</legend>
        {agreements.map(([name, text]) => (
          <div key={name}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-white/80 p-3 text-sm leading-7">
              <Checkbox
                name={name}
                value="true"
                checked={values[name] ?? false}
                onCheckedChange={(value) => setValue(name, value === true, { shouldValidate: true })}
                className="mt-1"
              />
              {text}
            </label>
            {errorFor(name)}
          </div>
        ))}
      </fieldset>

      <div className="hidden" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <Input id="website" {...register("website")} tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" formAction="/api/apply" formMethod="post" size="lg" disabled={isSubmitting} className="h-14 w-full rounded-xl text-base font-bold shadow-[0_10px_28px_rgba(37,87,214,.22)] transition-[transform,box-shadow] active:scale-[.98]">
        <PaperPlaneTiltIcon size={20} weight="fill" />
        {isSubmitting ? "جاري إرسال الطلب..." : "إرسال الطلب"}
      </Button>

      {status === "validation" && (
        <div role="alert" className="flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-7 text-amber-950">
          <WarningCircleIcon size={22} weight="fill" className="mt-0.5 shrink-0" />
          <div>
            <p className="font-bold">الطلب لم يُرسل لأن:</p>
            {validationMessages.length > 0
              ? <ul className="mt-1 list-disc ps-5">{validationMessages.map((message) => <li key={message}>{message}</li>)}</ul>
              : <p>تأكد من إكمال كل الحقول المطلوبة ثم حاول مرة ثانية.</p>}
          </div>
        </div>
      )}
      {status === "success" && (
        <div role="status" className="flex gap-3 rounded-xl border border-primary/20 bg-primary/7 p-4 text-sm leading-7 text-primary">
          <CheckCircleIcon size={24} weight="fill" className="mt-0.5 shrink-0" />
          تم استلام طلبك. راح نراجع المعلومات ونتواصل ويا المقبولين فقط.
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="flex gap-3 rounded-xl border border-destructive/20 bg-red-50 p-4 text-sm text-destructive">
          <WarningCircleIcon size={22} weight="fill" className="shrink-0" />
          صار خطأ أثناء الإرسال. جرّب مرة ثانية.
        </div>
      )}
    </form>
  );
}

function Field({ label, error, className = "", children }: { label: string; error: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <Label className="mb-2 block text-sm font-semibold">{label}</Label>
      {children}
      {error}
    </div>
  );
}

function NativeSelect({ options, ...props }: React.SelectHTMLAttributes<HTMLSelectElement> & { options: string[] }) {
  return (
    <select {...props} defaultValue="" className={`${fieldClass} w-full appearance-none bg-[linear-gradient(45deg,transparent_50%,#626873_50%),linear-gradient(135deg,#626873_50%,transparent_50%)] bg-[position:1.1rem_52%,.8rem_52%] bg-[size:.35rem_.35rem,.35rem_.35rem] bg-no-repeat pe-4 ps-10 outline-none focus:border-primary focus:ring-3 focus:ring-primary/15`}>
      <option value="" disabled>اختر إجابة</option>
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  );
}
