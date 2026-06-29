import { z } from "zod";

const required = (message: string) => z.string().trim().min(1, message);
const toNumber = (value: string) =>
  Number(
    value
      .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0)),
  );

export const applicationSchema = z.object({
  fullName: required("اكتب اسمك الكامل"),
  age: required("اكتب عمرك").refine((value) => {
    const age = toNumber(value);
    return Number.isInteger(age) && age >= 16 && age <= 70;
  }, "اكتب عمراً صحيحاً"),
  city: required("اكتب محافظتك أو مدينتك"),
  whatsapp: required("اكتب رقم واتساب").min(8, "تأكد من رقم واتساب"),
  socialAccount: z.string().trim(),
  salesExperience: required("اختر مستوى خبرتك"),
  dailyTime: required("اختر الوقت المتاح"),
  canMessage30: required("اختر إجابة"),
  strongestCity: required("اكتب أقوى محافظة عندك"),
  niches: z.array(z.string()).min(1, "اختر مجالاً واحداً على الأقل"),
  salesMessage: required("اكتب رسالة البيع").min(20, "نحتاج رسالة أوضح، 20 حرفاً على الأقل"),
  whyJoin: required("خبرنا ليش تريد تنضم").min(10, "اكتب جواباً أقصره 10 أحرف"),
  agreeCommission: z.boolean().refine(Boolean, "الموافقة مطلوبة"),
  agreePayment: z.boolean().refine(Boolean, "الموافقة مطلوبة"),
  agreeNoMoney: z.boolean().refine(Boolean, "الموافقة مطلوبة"),
  agreeLeadRules: z.boolean().refine(Boolean, "الموافقة مطلوبة"),
  website: z.string().optional().default(""),
});

export type ApplicationInput = z.input<typeof applicationSchema>;
