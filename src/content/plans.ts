/**
 * PLANS AND PRICES: the one file to edit.
 *
 * ┌──────────────────────────────────────────────────────────────────────────┐
 * │ EVERY PRICE BELOW IS A SAMPLE. None of them has been agreed.             │
 * │ The manager sets the real plan contents and prices here.                 │
 * └──────────────────────────────────────────────────────────────────────────┘
 *
 * How to edit
 *  - Plan name, summary and feature lines: change the `en` and `ar` text.
 *  - Price: change `amount` (a number). The currency and the period are set
 *    once, below, and apply to every plan with an amount.
 *  - A plan with no fixed price (pay as you go): use
 *    `price: { kind: "custom", label: { en: "...", ar: "..." } }`.
 *  - To add or remove a feature line, add or remove a `{ en, ar }` entry.
 *  - `highlighted: true` marks the one plan that gets the main button.
 *    Keep exactly one plan highlighted.
 *  - When the prices are final, set `showSampleLabel` to `false`: that
 *    removes the "Sample prices" label from the page.
 *
 * `npm test` checks this file: both languages present, one highlighted plan,
 * amounts positive.
 */
import type { Locale } from "./site";

export type Localised = Readonly<Record<Locale, string>>;

export type PlanPrice =
  | { readonly kind: "amount"; readonly amount: number }
  | { readonly kind: "custom"; readonly label: Localised };

export interface Plan {
  readonly id: "basic" | "pro" | "enterprise";
  readonly name: Localised;
  readonly summary: Localised;
  readonly price: PlanPrice;
  /** A short line under the price, such as how it is billed. Optional. */
  readonly priceNote?: Localised;
  readonly features: readonly Localised[];
  readonly highlighted: boolean;
}

export const pricing = {
  /** Shows the small "Sample prices" label on the page. Set to false when prices are final. */
  showSampleLabel: true,

  /** SAMPLE: currency shown before every amount. */
  currency: { en: "SAR", ar: "ر.س" } as Localised,

  /** SAMPLE: what one amount buys. */
  period: { en: "per user, per month", ar: "لكل مستخدم شهرياً" } as Localised,

  plans: [
    {
      id: "basic",
      name: { en: "Basic", ar: "الأساسية" },
      summary: {
        en: "For a team that wants its projects and work in one place.",
        ar: "لفريق يريد مشاريعه وأعماله في مكان واحد.",
      },
      /** SAMPLE PRICE */
      price: { kind: "amount", amount: 49 },
      features: [
        { en: "Projects, boards and backlogs", ar: "المشاريع واللوحات وقوائم الأعمال" },
        { en: "Releases, tests and incidents", ar: "الإصدارات والاختبارات والحوادث" },
        { en: "Tasks and shared knowledge", ar: "المهام والمعرفة المشتركة" },
        { en: "Arabic and English, light and dark", ar: "العربية والإنجليزية، الوضع الفاتح والداكن" },
        { en: "Roles and permissions", ar: "الأدوار والصلاحيات" },
      ],
      highlighted: false,
    },
    {
      id: "pro",
      name: { en: "Pro", ar: "الاحترافية" },
      summary: {
        en: "For an organisation that runs strategy and delivery together.",
        ar: "لمؤسسة تدير الاستراتيجية والتنفيذ معاً.",
      },
      /** SAMPLE PRICE */
      price: { kind: "amount", amount: 99 },
      features: [
        { en: "Everything in Basic", ar: "كل ما في الباقة الأساسية" },
        { en: "STRATA: cycles, themes, OKRs and project cards", ar: "ستراتا: الدورات والمحاور والأهداف وبطاقات المشاريع" },
        { en: "KPIs, targets, actuals and scorecards", ar: "المؤشرات والمستهدفات والقيم الفعلية وبطاقات الأداء" },
        { en: "Approvals, review forums and board packs", ar: "الاعتمادات ومنتديات المراجعة وحزم مجلس الإدارة" },
        { en: "Jira connection and file import", ar: "الربط مع Jira واستيراد الملفات" },
      ],
      highlighted: true,
    },
    {
      id: "enterprise",
      name: { en: "Enterprise", ar: "المؤسسات" },
      summary: {
        en: "Pay as you go, shaped around what your organisation needs.",
        ar: "ادفع بحسب الاستخدام، وفق ما تحتاجه مؤسستك.",
      },
      /** SAMPLE: no fixed amount; priced on the organisation's needs. */
      price: { kind: "custom", label: { en: "Pay as you go", ar: "بحسب الاستخدام" } },
      priceNote: {
        en: "Priced on your organisation's needs",
        ar: "تُسعَّر وفق احتياجات مؤسستك",
      },
      features: [
        { en: "Everything in Pro", ar: "كل ما في الباقة الاحترافية" },
        { en: "Pay only for the modules and users you use", ar: "ادفع فقط مقابل الوحدات والمستخدمين الفعليين" },
        { en: "Records controls: retention and legal holds", ar: "ضوابط السجلات: الاحتفاظ والحجوزات القانونية" },
        { en: "Set-up shaped to your structure and terms", ar: "تهيئة وفق هيكل مؤسستك ومصطلحاتها" },
        { en: "Hosting and support agreed with you", ar: "الاستضافة والدعم بالاتفاق معكم" },
      ],
      highlighted: false,
    },
  ] as readonly Plan[],
} as const;

/** The price as the page shows it: "SAR 49", or the plan's own label. */
export function priceText(plan: Plan, locale: Locale): string {
  if (plan.price.kind === "custom") return plan.price.label[locale];
  const amount = new Intl.NumberFormat("en-US").format(plan.price.amount);
  return locale === "ar" ? `${amount} ${pricing.currency.ar}` : `${pricing.currency.en} ${amount}`;
}
