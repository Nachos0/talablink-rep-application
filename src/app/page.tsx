import {
  ArrowLeftIcon,
  ArrowUpLeftIcon,
  CalendarCheckIcon,
  ChatCircleDotsIcon,
  CheckCircleIcon,
  ClipboardTextIcon,
  CoinsIcon,
  DeviceMobileIcon,
  InstagramLogoIcon,
  LinkSimpleIcon,
  MoneyIcon,
  PaperPlaneTiltIcon,
  PackageIcon,
  PencilSimpleIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  ShoppingBagOpenIcon,
  StorefrontIcon,
  TargetIcon,
  UserPlusIcon,
  WhatsappLogoIcon,
  WarningIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ApplicationForm } from "@/components/application-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: UserPlusIcon, title: "تسجل كمندوب", body: "نراجع طلبك ونرسل لك التعليمات والديمو إذا تم قبولك." },
  { icon: PaperPlaneTiltIcon, title: "تراسل المحلات", body: "تستخدم رسائل جاهزة وتعرض خدمة كتالوگ الطلبات على الصفحات والمحلات." },
  { icon: ShieldCheckIcon, title: "الزبون يدفع للإدارة", body: "إنت ما تستلم فلوس. الزبون يحوّل لحساب الإدارة ويرسل الوصل." },
  { icon: CoinsIcon, title: "تستلم عمولتك", body: "كل زبون يدفع ويتم تأكيده يعني 10,000 دينار تُدفع أسبوعياً." },
];

const fit = [
  "تعرف تستخدم Instagram وWhatsApp",
  "تحچي بطريقة محترمة وواضحة",
  "تگدر تراسل 30 صفحة باليوم",
  "تلتزم بالقواعد وما توعد بشي غير موجود",
  "عندك صبر ومتابعة",
];

const rules = [
  "الشغل بالعمولة فقط، مو راتب ثابت.",
  "العمولة 10,000 دينار عن كل زبون يدفع ويتم تأكيده.",
  "المندوب ما يستلم أي فلوس من الزبون.",
  "لازم تسجل الزبون بالنظام قبل مراسلته لمنع التكرار.",
  "ممنوع توعد الزبون بميزات مو موجودة.",
  "الدفع للمندوبين أسبوعي.",
];

const faqs = [
  ["هل هذا راتب ثابت؟", "لا، الشغل بالعمولة فقط."],
  ["شكد العمولة؟", "10,000 دينار عن كل زبون يدفع ويتم تأكيده."],
  ["متى أستلم العمولة؟", "الدفع يكون أسبوعي بعد تأكيد العملاء."],
  ["هل أستلم فلوس من الزبون؟", "لا، الزبون يحوّل للإدارة فقط."],
  ["هل أحتاج خبرة؟", "مو شرط، لكن لازم تعرف تراسل وتتابع بطريقة محترمة."],
];

const customerJourney = [
  ["يفتح الرابط", "الزبون يدخل من رابط البايو، الستوري أو رمز QR. ما يحتاج ينزّل تطبيق أو يسجل حساب."],
  ["يتصفح الكتالوگ", "يشوف المنتجات والصور والأسعار بمكان واحد بدل ما يسأل عن كل قطعة بالدايركت."],
  ["يختار طلبه", "يحدد المنتجات اللي يريدها، وتترتب تفاصيل الطلب بصورة واضحة."],
  ["يرسل على واتساب", "بضغطة واحدة ينفتح واتساب برسالة جاهزة بيها تفاصيل اختياره حتى يكمل الطلب ويا المحل."],
];

const packageFeatures = [
  [LinkSimpleIcon, "رابط كتالوگ خاص", "رابط واحد ينحط بالبايو وينرسل لأي زبون."],
  [ShoppingBagOpenIcon, "عرض المنتجات والأسعار", "كتالوگ مرتب يخلي الخيارات واضحة قبل المراسلة."],
  [WhatsappLogoIcon, "طلب واتساب جاهز", "رسالة جاهزة بتفاصيل اختيار الزبون بدل الطلب العشوائي."],
  [PencilSimpleIcon, "لوحة تعديل", "صاحب المحل يضيف ويعدّل المنتجات والأسعار من لوحته."],
  [QrCodeIcon, "رمز QR", "يستخدمه المحل بالستوري، داخل المحل أو على المطبوعات."],
];

const targetBusinesses = [
  "صفحات الملابس والإكسسوارات",
  "الكوزمتك والعناية",
  "المطاعم والكافيهات",
  "العطور",
  "الأكل البيتي والحلويات",
  "الصالونات وأصحاب الخدمات",
];

const salesFramework = [
  ["لاحظ", "شوف الصفحة أولاً: هل عندهم منتجات كثيرة؟ هل الأسعار موزعة بين المنشورات؟ هل الطلب يتم بالدايركت أو واتساب؟"],
  ["اسأل", "اسأل سؤالاً بسيطاً عن طريقة استقبال الطلبات، ولا تبدأ برسالة طويلة أو ضغط مباشر."],
  ["اربط", "اشرح الفائدة المناسبة لمشكلتهم: كتالوگ مرتب، أسعار واضحة، وطلب واتساب جاهز."],
  ["اعرض", "أرسل الديمو، وضّح أن السعر 35 ألف دينار، وخلي صاحب المحل يشوف التجربة بنفسه."],
];

export default async function Home({ searchParams }: PageProps<"/">) {
  const application = (await searchParams).application;
  const initialStatus = application === "success" || application === "error" || application === "invalid"
    ? application === "invalid" ? "validation" : application
    : "idle";

  return (
    <main className="overflow-hidden">
      <header className="relative z-20 mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label="رابط طلب - الرئيسية">
          <Logo />
          <span className="font-bold">رابط طلب</span>
          <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">TalabLink</span>
        </a>
        <Button render={<a href="#apply" />} className="h-10 rounded-xl px-4 font-bold">
          قدّم الآن
          <ArrowLeftIcon />
        </Button>
      </header>

      <section className="relative mx-auto grid min-h-[calc(100dvh-4.5rem)] max-w-7xl items-center gap-12 px-5 py-10 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-14">
        <div className="absolute -left-24 top-6 -z-10 h-80 w-80 rounded-full bg-primary/8 blur-3xl" />
        <div className="max-w-2xl">
          <Badge className="hero-enter mb-5 h-8 rounded-lg bg-primary/9 px-3 text-primary">
            فرصتك تشتغل من موبايلك
          </Badge>
          <h1 className="hero-enter text-[clamp(2.65rem,6vw,5.6rem)] font-black leading-[1.16] tracking-[-.055em]">
            اشتغل أونلاين كمندوب مبيعات
            <span className="block text-primary">مع رابط طلب</span>
          </h1>
          <p className="hero-enter mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            راسل المحلات وصفحات الإنستا، عرّفهم بالخدمة، وخذ عمولتك عن كل اشتراك مؤكد.
          </p>
          <div className="hero-enter mt-8 flex flex-wrap gap-3">
            <Button render={<a href="#apply" />} size="lg" className="h-14 rounded-xl px-7 text-base font-bold shadow-[0_12px_30px_rgba(37,87,214,.24)]">
              قدّم الآن
              <ArrowUpLeftIcon weight="bold" />
            </Button>
            <Button render={<a href="#how" />} variant="outline" size="lg" className="h-14 rounded-xl bg-white/70 px-7 text-base">
              شلون الشغل؟
            </Button>
          </div>
        </div>

        <CatalogPreview />
      </section>

      <section className="border-y bg-white/75">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-x-reverse divide-border px-5 sm:grid-cols-4 lg:px-8">
          {[
            ["10,000", "دينار لكل زبون", MoneyIcon],
            ["100%", "شغل من الموبايل", DeviceMobileIcon],
            ["صفر", "رأس مال مطلوب", ShieldCheckIcon],
            ["أسبوعي", "موعد الدفع", CalendarCheckIcon],
          ].map(([value, label, Icon]) => (
            <div key={String(label)} className="flex min-h-36 flex-col justify-center px-4 py-6 text-center">
              <Icon size={23} className="mx-auto mb-3 text-primary" />
              <strong className="text-2xl tracking-tight">{String(value)}</strong>
              <span className="mt-1 text-xs text-muted-foreground sm:text-sm">{String(label)}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="reveal max-w-2xl">
          <h2 className="text-4xl font-black tracking-[-.04em] sm:text-5xl">شلون الشغل؟</h2>
          <p className="mt-4 leading-8 text-muted-foreground">أربع خطوات واضحة من التسجيل إلى استلام العمولة.</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2">
          {steps.map(({ icon: Icon, title, body }, index) => (
            <article key={title} className="reveal group relative bg-card p-6 sm:p-8">
              <span className="absolute left-6 top-5 font-mono text-xs text-muted-foreground">0{index + 1}</span>
              <div className="mb-8 grid size-12 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon size={24} weight="duotone" />
              </div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative border-y bg-[#e9eefb]">
        <div className="dot-grid absolute inset-y-0 left-0 w-1/2" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:py-32">
          <div className="reveal">
            <h2 className="max-w-xl text-4xl font-black leading-[1.3] tracking-[-.04em] sm:text-5xl">شنو الخدمة اللي راح تبيعها؟</h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
              رابط طلب يسوي للمحل كتالوگ مرتب: الزبون يشوف المنتجات والأسعار، يختار طلبه، وينفتح واتساب برسالة جاهزة.
              هيچ تقل أسئلة الدايركت وتترتب الطلبات.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              [ShoppingBagOpenIcon, "كتالوگ منتجات"],
              [QrCodeIcon, "QR للبايو والستوري"],
              [WhatsappLogoIcon, "طلب واتساب جاهز"],
              [ClipboardTextIcon, "لوحة تعديل منتجات"],
            ].map(([Icon, label], index) => (
              <div key={String(label)} className={`reveal flex min-h-40 flex-col justify-between rounded-2xl border border-white/70 p-5 shadow-[0_12px_32px_rgba(37,87,214,.07)] ${index === 0 ? "bg-primary text-white" : "bg-white"}`}>
                <Icon size={29} weight="duotone" className={index === 0 ? "text-white" : "text-primary"} />
                <strong className="max-w-36 leading-7">{String(label)}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[.78fr_1.22fr]">
          <div className="reveal lg:sticky lg:top-10 lg:self-start">
            <Badge variant="outline" className="mb-5 h-8 rounded-lg border-primary/20 bg-primary/5 px-3 text-primary">
              افهم المنتج قبل ما تبيعه
            </Badge>
            <h2 className="max-w-lg text-4xl font-black leading-[1.3] tracking-[-.04em] sm:text-5xl">
              رابط طلب مو متجر جديد ولا بديل عن واتساب
            </h2>
            <p className="mt-6 max-w-lg leading-8 text-muted-foreground">
              هو صفحة كتالوگ سهلة تربط منتجات المحل بواتساب. ترتّب مرحلة الاختيار للزبون، وبعدها يبقى التواصل وإكمال الطلب داخل واتساب مثل ما متعود صاحب المحل.
            </p>
            <div className="mt-7 flex items-start gap-3 rounded-xl border border-primary/15 bg-primary/5 p-4 text-sm leading-7">
              <ChatCircleDotsIcon size={24} weight="duotone" className="mt-0.5 shrink-0 text-primary" />
              <p><strong className="text-foreground">الجملة الأهم بالمبيعات:</strong> الخدمة ما تغيّر شغل المحل؛ هي ترتّبه قبل ما توصل رسالة الزبون.</p>
            </div>
          </div>

          <div className="border-t">
            <div className="py-7 sm:flex sm:items-start sm:justify-between sm:gap-8">
              <div>
                <span className="text-sm font-bold text-destructive">قبل رابط طلب</span>
                <h3 className="mt-2 text-2xl font-black">الزبون يسأل، والمحل يعيد نفس الأجوبة</h3>
              </div>
              <ul className="mt-5 max-w-md space-y-3 text-sm leading-7 text-muted-foreground sm:mt-0">
                <li>«شكد السعر؟» و«شنو المتوفر؟» تتكرر بالدايركت.</li>
                <li>المنتجات والأسعار موزعة بين المنشورات والهايلايت.</li>
                <li>الطلب يوصل ناقص أو غير مرتب ويحتاج أسئلة إضافية.</li>
              </ul>
            </div>
            <div className="border-y border-primary/20 bg-primary px-5 py-7 text-white sm:flex sm:items-start sm:justify-between sm:gap-8 sm:px-7">
              <div>
                <span className="text-sm font-bold text-white/70">بعد رابط طلب</span>
                <h3 className="mt-2 text-2xl font-black">الزبون يختار أولاً، ثم يرسل طلباً واضحاً</h3>
              </div>
              <ul className="mt-5 max-w-md space-y-3 text-sm leading-7 text-white/75 sm:mt-0">
                <li>رابط واحد يجمع المنتجات والأسعار.</li>
                <li>الزبون يتصفح وحده بأي وقت.</li>
                <li>الطلب ينتقل إلى واتساب برسالة جاهزة.</li>
              </ul>
            </div>
            <div className="pt-9">
              <h3 className="text-2xl font-black">تجربة الزبون خطوة بخطوة</h3>
              <div className="mt-7">
                {customerJourney.map(([title, body], index) => (
                  <div key={title} className="reveal grid grid-cols-[3rem_1fr] gap-4 border-t py-6">
                    <span className="font-mono text-sm font-semibold text-primary">0{index + 1}</span>
                    <div>
                      <h4 className="font-bold">{title}</h4>
                      <p className="mt-2 max-w-xl text-sm leading-7 text-muted-foreground">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-white">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
          <div className="reveal max-w-2xl">
            <h2 className="text-4xl font-black leading-[1.3] tracking-[-.04em] sm:text-5xl">شنو يحصل المحل مقابل 35 ألف دينار؟</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              إنت تبيع حل كامل لترتيب عرض المنتجات واستلام الاختيارات، مو مجرد رابط فارغ.
            </p>
          </div>

          <div className="mt-12 grid gap-3 lg:grid-cols-[1.35fr_.65fr]">
            <div className="grid gap-3 sm:grid-cols-2">
              {packageFeatures.map(([Icon, title, body], index) => (
                <article key={String(title)} className={`reveal min-h-48 rounded-2xl border p-6 ${index === 0 ? "border-primary/20 bg-[#e9eefb] sm:row-span-2 sm:min-h-full" : "bg-background"}`}>
                  <Icon size={27} weight="duotone" className="text-primary" />
                  <h3 className="mt-8 font-bold">{String(title)}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{String(body)}</p>
                </article>
              ))}
            </div>
            <aside className="reveal flex min-h-80 flex-col justify-between rounded-2xl bg-foreground p-7 text-white sm:p-9">
              <div>
                <span className="text-sm text-white/60">سعر الخدمة الذي تعرضه</span>
                <p className="mt-3 text-5xl font-black tracking-[-.05em]">35,000</p>
                <span className="mt-2 block text-sm text-white/60">دينار عراقي</span>
              </div>
              <div className="border-t border-white/15 pt-6 text-sm leading-7 text-white/70">
                لا توعد بتخفيض، مبيعات مضمونة، أو ميزة مو موجودة بالديمو. وضّح القيمة وخلي العميل يقرر.
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[.95fr_1.05fr]">
          <div className="reveal">
            <TargetIcon size={34} weight="duotone" className="text-primary" />
            <h2 className="mt-6 text-4xl font-black leading-[1.3] tracking-[-.04em]">منو الزبون المناسب للخدمة؟</h2>
            <p className="mt-5 max-w-xl leading-8 text-muted-foreground">
              ركّز على بزنس يعرض منتجات أو خيارات كثيرة ويستقبل الطلبات بالرسائل. كلما كانت أسئلة الأسعار والتوفر تتكرر، تكون فائدة الكتالوگ أوضح.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {targetBusinesses.map((business) => (
                <span key={business} className="rounded-lg border bg-white px-4 py-2.5 text-sm">{business}</span>
              ))}
            </div>
          </div>

          <div className="reveal overflow-hidden rounded-2xl border bg-white">
            <div className="border-b bg-secondary/60 p-5 sm:p-6">
              <h3 className="font-bold">إشارات تخليك تعرف أن الصفحة مناسبة</h3>
            </div>
            {[
              ["الطلبات بالدايركت أو واتساب", "الخدمة تبقي واتساب وتدخل له طلباً أوضح."],
              ["الأسعار مو واضحة أو تتغير", "صاحب المحل يعدّلها من لوحة المنتجات."],
              ["عندهم منتجات أو أصناف كثيرة", "الكتالوگ يجمعها بمكان واحد سهل التصفح."],
              ["ينشرون «للطلب راسلونا»", "هنا تگدر تعرض رابطاً يخلي الزبون يختار قبل المراسلة."],
            ].map(([signal, meaning]) => (
              <div key={signal} className="grid gap-2 border-b p-5 last:border-0 sm:grid-cols-2 sm:gap-6 sm:p-6">
                <strong className="text-sm">{signal}</strong>
                <p className="text-sm leading-7 text-muted-foreground">{meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-foreground text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr]">
            <div className="reveal">
              <PackageIcon size={34} weight="duotone" className="text-[#86a8ff]" />
              <h2 className="mt-6 text-4xl font-black leading-[1.3] tracking-[-.04em] sm:text-5xl">شلون تشرحها لصاحب المحل؟</h2>
              <p className="mt-5 max-w-md text-sm leading-8 text-white/60">
                لا تحفظ كلاماً طويلاً. افهم الصفحة، اكتشف مشكلتها، واربط رابط طلب بالمشكلة الموجودة فعلاً.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-2">
              {salesFramework.map(([title, body], index) => (
                <div key={title} className="reveal bg-foreground p-6 sm:p-8">
                  <span className="font-mono text-xs text-[#86a8ff]">0{index + 1}</span>
                  <h3 className="mt-5 text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-4 lg:grid-cols-3">
            {[
              ["«إحنا أصلاً نطلب بواتساب»", "ممتاز، رابط طلب ما يلغي واتساب. الزبون يختار من الكتالوگ وبعدها يوصلك طلبه جاهز على واتساب."],
              ["«عندي هايلايت للمنتجات»", "الهايلايت مفيد للعرض، بس الكتالوگ يجمع المنتج والسعر والاختيار والطلب برابط واحد قابل للتحديث."],
              ["«أخاف يكون استخدامه صعب»", "ابدأ بالديمو وخليه يجرب كزبون. ورّيه مسار الاختيار وفتح رسالة واتساب بدل ما تشرح بالكلام فقط."],
            ].map(([question, answer]) => (
              <article key={question} className="reveal rounded-2xl border border-white/15 p-6">
                <h3 className="font-bold text-[#a9beff]">{question}</h3>
                <p className="mt-4 text-sm leading-7 text-white/65">{answer}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-primary p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div>
              <span className="text-sm text-white/70">شرح مختصر جاهز كبداية</span>
              <p className="mt-3 max-w-3xl text-base font-semibold leading-8">
                «رابط طلب يسويلكم كتالوگ مرتب للمنتجات والأسعار. الزبون يفتح الرابط، يختار اللي يريده، وبعدها يوصلكم الطلب برسالة جاهزة على واتساب.»
              </p>
            </div>
            <a href="#apply" className="mt-6 inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary transition-transform active:scale-[.98] sm:mt-0">
              فهمت المنتج؟ قدّم
              <ArrowLeftIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-24 lg:grid-cols-[.8fr_1.2fr] lg:px-8 lg:py-32">
        <div className="reveal rounded-2xl bg-foreground p-7 text-white sm:p-9">
          <h2 className="text-3xl font-black tracking-[-.04em]">منو نحتاج؟</h2>
          <div className="mt-8 space-y-5">
            {fit.map((item) => (
              <div key={item} className="flex items-start gap-3 text-sm leading-7 text-white/75">
                <CheckCircleIcon size={21} weight="fill" className="mt-0.5 shrink-0 text-[#86a8ff]" />
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="reveal rounded-2xl border border-primary/15 bg-white p-7 sm:p-9">
          <div className="flex items-center gap-3 text-primary">
            <WarningIcon size={26} weight="duotone" />
            <h2 className="text-2xl font-black">قواعد مهمة قبل التقديم</h2>
          </div>
          <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
            {rules.map((rule) => (
              <p key={rule} className="border-t py-4 text-sm leading-7 text-muted-foreground">{rule}</p>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="border-y bg-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-[.72fr_1.28fr] lg:px-8 lg:py-32">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <span className="font-mono text-xs font-semibold text-primary">APPLICATION / 01</span>
            <h2 className="mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">قدّم كمندوب</h2>
            <p className="mt-5 max-w-md text-sm leading-8 text-muted-foreground">
              عبّي المعلومات بوضوح. نراجع كل طلب ونتواصل ويا الأشخاص المناسبين للمرحلة الجاية.
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-xl bg-secondary p-4 text-sm">
              <ShieldCheckIcon size={25} className="shrink-0 text-primary" weight="duotone" />
              معلوماتك تُستخدم لمراجعة طلب التقديم فقط.
            </div>
          </div>
          <div className="rounded-2xl border bg-background p-5 shadow-[0_24px_70px_rgba(37,54,90,.08)] sm:p-8 lg:p-10">
            <ApplicationForm initialStatus={initialStatus} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-24 lg:py-32">
        <h2 className="text-center text-4xl font-black tracking-[-.04em]">أسئلة تنسأل هواي</h2>
        <Accordion className="mt-10 rounded-2xl border bg-white px-5 sm:px-7">
          {faqs.map(([question, answer]) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="py-6 text-right text-base font-bold">{question}</AccordionTrigger>
              <AccordionContent className="pb-6 leading-7 text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-sm text-muted-foreground sm:flex-row lg:px-8">
          <div className="flex items-center gap-3 text-foreground"><Logo /><strong>رابط طلب</strong></div>
          <p>فرصة واضحة، قواعد واضحة، وعمولة على النتيجة.</p>
          <span className="font-mono text-xs" dir="ltr">TalabLink © 2026</span>
        </div>
      </footer>
    </main>
  );
}

function Logo() {
  return (
    <span className="relative grid size-9 place-items-center rounded-xl bg-primary text-white shadow-[0_6px_16px_rgba(37,87,214,.22)]" aria-hidden="true">
      <LinkSimpleIcon size={20} weight="bold" />
    </span>
  );
}

function CatalogPreview() {
  return (
    <div className="hero-enter relative mx-auto w-full max-w-md lg:justify-self-end">
      <div className="absolute -inset-5 -z-10 rotate-3 rounded-[2rem] border border-primary/10 bg-primary/5" />
      <div className="overflow-hidden rounded-2xl border bg-white shadow-[0_30px_80px_rgba(37,54,90,.14)]">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-[#111318] text-white"><StorefrontIcon size={20} /></span>
            <div><strong className="block text-sm">متجر المدى</strong><span className="text-[11px] text-muted-foreground">كتالوگ الطلبات</span></div>
          </div>
          <Badge variant="secondary" className="h-7 rounded-lg"><InstagramLogoIcon /> @almada</Badge>
        </div>
        <div className="grid grid-cols-2 gap-3 p-4">
          {[["#e6ebfa", "باقة يومية", "12,000"], ["#dce7e3", "باقة خاصة", "18,000"]].map(([color, title, price], index) => (
            <div key={title} className="overflow-hidden rounded-xl border">
              <div className="relative h-28" style={{ background: color }}>
                <span className="absolute inset-4 rounded-[50%_44%_55%_40%] border-8 border-white/60 bg-white/40 shadow-inner" />
                {index === 1 && <span className="absolute bottom-3 left-4 size-7 rounded-full bg-primary/80" />}
              </div>
              <div className="p-3"><strong className="text-xs">{title}</strong><p className="mt-1 font-mono text-xs text-primary">{price} IQD</p></div>
            </div>
          ))}
        </div>
        <div className="mx-4 mb-4 flex items-center justify-center gap-2 rounded-xl bg-[#1f9d58] py-3 text-sm font-bold text-white">
          <WhatsappLogoIcon size={20} weight="fill" /> اطلب عبر واتساب
        </div>
      </div>
      <div className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-xl border bg-white p-3 shadow-[0_16px_40px_rgba(37,54,90,.12)] sm:-right-7">
        <span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary"><QrCodeIcon size={21} /></span>
        <div><strong className="block text-xs">رابط واحد</strong><span className="text-[10px] text-muted-foreground">كل الطلبات بمكان</span></div>
      </div>
    </div>
  );
}
