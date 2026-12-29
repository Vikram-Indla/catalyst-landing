import type { Locale } from "@/shared/i18n/locale";

/** One piece of text in every language of the page. */
export type Localised = Readonly<Record<Locale, string>>;

/** A fixed amount, or words for a plan that is priced another way. */
export type PlanPrice =
  | { readonly kind: "amount"; readonly amount: number }
  | { readonly kind: "custom"; readonly label: Localised; readonly note: Localised };

/** One plan as the page shows it. */
export interface Plan {
  readonly id: "basic" | "pro" | "enterprise";
  readonly name: Localised;
  readonly summary: Localised;
  readonly price: PlanPrice;
  readonly features: readonly Localised[];
  readonly isRecommended: boolean;
}

interface Pricing {
  readonly showSampleLabel: boolean;
  readonly currency: Localised;
  readonly period: Localised;
  readonly plans: readonly Plan[];
}

/**
 * PLANS AND PRICES: the one file to edit. EVERY PRICE HERE IS A SAMPLE; none has been agreed.
 * Set `showSampleLabel` to true to say so on the page. `README.md` says how to edit each line.
 */
export const pricing: Pricing = {
  showSampleLabel: false,
  currency: { en: "SAR", ar: "ر.س" },
  period: { en: "per user, per month", ar: "لكل مستخدم شهرياً" },
  plans: [
    {
      id: "basic",
      name: { en: "Basic", ar: "الأساسية" },
      summary: {
        en: "For a team that wants its projects and work in one place.",
        ar: "لفريق يريد مشاريعه وأعماله في مكان واحد.",
      },
      price: { kind: "amount", amount: 49 },
      features: [
        { en: "Projects, boards and backlogs", ar: "المشاريع واللوحات وقوائم الأعمال" },
        { en: "Releases, tests and incidents", ar: "الإصدارات والاختبارات والحوادث" },
        { en: "Tasks and shared knowledge", ar: "المهام والمعرفة المشتركة" },
        {
          en: "Arabic and English, light and dark",
          ar: "العربية والإنجليزية، الوضع الفاتح والداكن",
        },
        { en: "Roles and permissions", ar: "الأدوار والصلاحيات" },
      ],
      isRecommended: false,
    },
    {
      id: "pro",
      name: { en: "Pro", ar: "الاحترافية" },
      summary: {
        en: "For an organisation that runs strategy and delivery together.",
        ar: "لمؤسسة تدير الاستراتيجية والتنفيذ معاً.",
      },
      price: { kind: "amount", amount: 99 },
      features: [
        { en: "Everything in Basic", ar: "كل ما في الباقة الأساسية" },
        {
          en: "STRATA: cycles, themes, OKRs and project cards",
          ar: "ستراتا: الدورات والمحاور والأهداف وبطاقات المشاريع",
        },
        {
          en: "KPIs, targets, actuals and scorecards",
          ar: "المؤشرات والمستهدفات والقيم الفعلية وبطاقات الأداء",
        },
        {
          en: "Approvals, review forums and board packs",
          ar: "الاعتمادات ومنتديات المراجعة وحزم مجلس الإدارة",
        },
        { en: "Jira connection and file import", ar: "الربط مع Jira واستيراد الملفات" },
      ],
      isRecommended: true,
    },
    {
      id: "enterprise",
      name: { en: "Enterprise", ar: "المؤسسات" },
      summary: {
        en: "Pay as you go, shaped around what your organisation needs.",
        ar: "ادفع بحسب الاستخدام، وفق ما تحتاجه مؤسستك.",
      },
      price: {
        kind: "custom",
        label: { en: "Pay as you go", ar: "بحسب الاستخدام" },
        note: {
          en: "Priced on your organisation's needs",
          ar: "تُسعَّر وفق احتياجات مؤسستك",
        },
      },
      features: [
        { en: "Everything in Pro", ar: "كل ما في الباقة الاحترافية" },
        {
          en: "Pay only for the modules and users you use",
          ar: "ادفع فقط مقابل الوحدات والمستخدمين الفعليين",
        },
        {
          en: "Records controls: retention and legal holds",
          ar: "ضوابط السجلات: الاحتفاظ والحجوزات القانونية",
        },
        { en: "Set-up shaped to your structure and terms", ar: "تهيئة وفق هيكل مؤسستك ومصطلحاتها" },
        { en: "Hosting and support agreed with you", ar: "الاستضافة والدعم بالاتفاق معكم" },
      ],
      isRecommended: false,
    },
  ],
};
