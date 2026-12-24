// بيانات اصطناعية بالكامل: رموز وأسماء وهمية لا تمثل أوراقاً مالية أو جهات حقيقية.
import type { Mockup, T } from "@/products/mockups/types";

const client = (t: T, n: string) => t(`Client ${n}`, `العميل ${n}`);

export function portfolio(t: T): Mockup[] {
  const nav = [t("Overview", "نظرة عامة"), t("Portfolios", "المحافظ"), t("Holdings", "المقتنيات"), t("Performance", "الأداء"), t("Transactions", "الحركات"), t("Reports", "التقارير")];
  return [
    {
      title: t("Portfolio overview", "نظرة عامة على المحفظة"),
      caption: t("Portfolio dashboard", "لوحة المحفظة"),
      nav, active: 0,
      rows: [
        [{ k: "kpis", items: [[t("Market value", "القيمة السوقية"), "12.4M", "USD"], [t("Unrealized gain", "ربح غير محقق"), "+640K", "+5.4%"], [t("Cash", "النقد"), "1.1M", "8.9%"], [t("Portfolios", "المحافظ"), "36", t("demo data", "بيانات تجريبية")]] }],
        [
          { k: "line", title: t("Value over time", "القيمة عبر الزمن"), points: [52, 55, 53, 61, 59, 66, 70, 68, 76], labels: ["Q1", "Q2", "Q3", "Q4"] },
          { k: "donut", title: t("Asset allocation", "توزيع الأصول"), items: [[t("Equities", "الأسهم"), 61], [t("Fixed income", "الدخل الثابت"), 30], [t("Cash", "النقد"), 9]] },
        ],
      ],
    },
    {
      title: t("Holdings", "المقتنيات"),
      caption: t("Holdings and valuation", "المقتنيات والتقييم"),
      nav, active: 2,
      rows: [[{ k: "table", title: t("Current positions", "المراكز الحالية"), cols: [t("Instrument", "الأداة"), t("Quantity", "الكمية"), t("Market value", "القيمة السوقية"), t("Change", "التغير"), t("Weight", "الوزن")], rows: [["ALPHA", "25,000", "1,862,500", { chip: "+4.2%", tone: "good" }, { bar: 62 }], ["BETA", "12,400", "1,240,000", { chip: "+1.1%", tone: "good" }, { bar: 41 }], ["GAMMA", "40,000", "980,000", { chip: "-2.3%", tone: "bad" }, { bar: 33 }], ["DELTA-BOND", "900", "915,300", { chip: "+0.4%", tone: "good" }, { bar: 30 }], ["SIGMA", "7,800", "702,000", { chip: "-0.8%", tone: "bad" }, { bar: 23 }], ["OMEGA-SUKUK", "600", "611,400", { chip: "+0.2%", tone: "good" }, { bar: 20 }]] }]],
    },
    {
      title: t("Performance", "الأداء"),
      caption: t("Performance and exposure", "الأداء والانكشاف"),
      nav, active: 3,
      rows: [[
        { k: "bars", title: t("Return by sector", "العائد حسب القطاع"), items: [[t("Banking", "البنوك"), 82, "+6.8%"], [t("Industry", "الصناعة"), 54, "+4.1%"], [t("Telecom", "الاتصالات"), 37, "+2.6%"], [t("Real estate", "العقار"), 21, "+1.3%"], [t("Energy", "الطاقة"), 66, "+5.2%"]] },
        { k: "line", title: t("Portfolio and benchmark", "المحفظة مقابل المؤشر"), points: [40, 44, 49, 47, 55, 60, 58, 67], compare: [40, 42, 45, 46, 49, 52, 54, 57], labels: [t("Jan", "ك2"), t("Apr", "نيسان"), t("Jul", "تموز"), t("Oct", "ت1")] },
      ]],
    },
  ];
}

export function oms(t: T): Mockup[] {
  const nav = [t("Order book", "سجل الأوامر"), t("New order", "أمر جديد"), t("Approvals", "الموافقات"), t("Executions", "التنفيذات"), t("Limits", "الحدود"), t("Reports", "التقارير")];
  const buy = { chip: t("Buy", "شراء"), tone: "good" as const };
  const sell = { chip: t("Sell", "بيع"), tone: "bad" as const };
  const filled = { chip: t("Filled", "منفّذ"), tone: "good" as const };
  const part = { chip: t("Partial", "جزئي"), tone: "warn" as const };
  const pending = { chip: t("Pending", "معلّق"), tone: "info" as const };
  return [
    {
      title: t("Order book", "سجل الأوامر"),
      caption: t("Live order monitor", "متابعة الأوامر"),
      nav, active: 0,
      rows: [
        [{ k: "kpis", items: [[t("Orders today", "أوامر اليوم"), "186", t("demo data", "بيانات تجريبية")], [t("Filled", "منفّذة"), "142", "76%"], [t("Pending", "معلّقة"), "31", t("5 to approve", "5 للموافقة")], [t("Rejected", "مرفوضة"), "13", "7%"]] }],
        [{ k: "table", title: t("Recent orders", "آخر الأوامر"), cols: [t("Order", "الأمر"), t("Client", "العميل"), t("Symbol", "الرمز"), t("Side", "النوع"), t("Quantity", "الكمية"), t("Status", "الحالة")], rows: [["ORD-5521", client(t, "A"), "ALPHA", buy, "5,000", filled], ["ORD-5520", client(t, "B"), "GAMMA", sell, "12,000", part], ["ORD-5519", client(t, "C"), "BETA", buy, "1,500", pending], ["ORD-5518", client(t, "D"), "SIGMA", buy, "800", filled]] }],
      ],
    },
    {
      title: t("New order", "أمر جديد"),
      caption: t("Order entry with checks", "إدخال الأمر والفحوصات"),
      nav, active: 1,
      rows: [[
        { k: "form", title: t("Order ticket", "بطاقة الأمر"), fields: [[t("Client", "العميل"), client(t, "A")], [t("Symbol", "الرمز"), "ALPHA"], [t("Side", "النوع"), t("Buy", "شراء")], [t("Quantity", "الكمية"), "5,000"], [t("Limit price", "السعر المحدد"), "74.50"], [t("Validity", "الصلاحية"), t("Day", "يومي")]], action: t("Submit order", "إرسال الأمر") },
        { k: "table", title: t("Pre-trade checks", "فحوصات ما قبل التنفيذ"), cols: [t("Check", "الفحص"), t("Result", "النتيجة")], rows: [[t("Available balance", "الرصيد المتاح"), { chip: t("Passed", "ناجح"), tone: "good" }], [t("Client limit", "حد العميل"), { chip: t("Passed", "ناجح"), tone: "good" }], [t("Restricted list", "قائمة الحظر"), { chip: t("Passed", "ناجح"), tone: "good" }], [t("Order size", "حجم الأمر"), { chip: t("Review", "مراجعة"), tone: "warn" }]] },
      ]],
    },
    {
      title: t("Executions", "التنفيذات"),
      caption: t("Execution tracking", "متابعة التنفيذ"),
      nav, active: 3,
      rows: [[
        { k: "line", title: t("Executed value through the day", "قيمة التنفيذ خلال اليوم"), points: [8, 19, 27, 38, 46, 58, 71, 79], labels: ["10:00", "11:00", "12:00", "13:00"] },
        { k: "bars", title: t("Fill progress", "نسبة التنفيذ"), items: [["ORD-5520", 65, "65%"], ["ORD-5517", 40, "40%"], ["ORD-5514", 90, "90%"], ["ORD-5509", 100, "100%"], ["ORD-5502", 15, "15%"]] },
      ]],
    },
  ];
}

export function brokerage(t: T): Mockup[] {
  const nav = [t("Operations", "العمليات"), t("Accounts", "الحسابات"), t("Settlement", "التسوية"), t("Commissions", "العمولات"), t("Statements", "الكشوفات"), t("Reports", "التقارير")];
  const done = { chip: t("Settled", "مسوّاة"), tone: "good" as const };
  const due = { chip: t("Due today", "تستحق اليوم"), tone: "warn" as const };
  return [
    {
      title: t("Operations overview", "نظرة عامة على العمليات"),
      caption: t("Back-office dashboard", "لوحة العمليات الخلفية"),
      nav, active: 0,
      rows: [
        [{ k: "kpis", items: [[t("Client accounts", "حسابات العملاء"), "1,248", t("demo data", "بيانات تجريبية")], [t("Trades today", "صفقات اليوم"), "312", "USD 4.8M"], [t("To settle", "بانتظار التسوية"), "27", t("T+2", "T+2")], [t("Exceptions", "استثناءات"), "4", t("to review", "للمراجعة")]] }],
        [
          { k: "bars", title: t("End-of-day steps", "خطوات نهاية اليوم"), items: [[t("Trade import", "استيراد الصفقات"), 100, "100%"], [t("Fees and commissions", "الرسوم والعمولات"), 100, "100%"], [t("Reconciliation", "المطابقة"), 70, "70%"], [t("Statements", "الكشوفات"), 20, "20%"]] },
          { k: "donut", title: t("Settlement status", "حالة التسوية"), items: [[t("Settled", "مسوّاة"), 81], [t("Pending", "معلّقة"), 15], [t("Exception", "استثناء"), 4]] },
        ],
      ],
    },
    {
      title: t("Client account", "حساب العميل"),
      caption: t("Account statement", "كشف حساب العميل"),
      nav, active: 1,
      rows: [
        [{ k: "kpis", items: [[t("Cash balance", "الرصيد النقدي"), "84,320", "USD"], [t("Securities value", "قيمة الأوراق"), "412,900", "USD"], [t("Blocked", "محجوز"), "12,000", "USD"]] }],
        [{ k: "table", title: t("Statement · Client A", "كشف الحساب · العميل A"), cols: [t("Date", "التاريخ"), t("Description", "البيان"), t("Debit", "مدين"), t("Credit", "دائن"), t("Balance", "الرصيد")], rows: [["01/03", t("Opening balance", "رصيد افتتاحي"), "—", "—", "96,000"], ["02/03", t("Buy ALPHA", "شراء ALPHA"), "37,250", "—", "58,750"], ["04/03", t("Deposit", "إيداع"), "—", "20,000", "78,750"], ["06/03", t("Sell BETA", "بيع BETA"), "—", "6,100", "84,850"], ["06/03", t("Commission", "عمولة"), "530", "—", "84,320"]] }],
      ],
    },
    {
      title: t("Settlement and fees", "التسوية والرسوم"),
      caption: t("Settlement and commissions", "التسوية والعمولات"),
      nav, active: 2,
      rows: [[
        { k: "table", title: t("Settlement queue", "قائمة التسوية"), cols: [t("Trade", "الصفقة"), t("Client", "العميل"), t("Status", "الحالة")], rows: [["TR-9012", client(t, "A"), done], ["TR-9013", client(t, "B"), due], ["TR-9014", client(t, "C"), done], ["TR-9015", client(t, "D"), due], ["TR-9016", client(t, "E"), done]] },
        { k: "bars", title: t("Commissions by channel", "العمولات حسب القناة"), items: [[t("Desk", "المكتب"), 78, "18.4K"], [t("Online", "إلكتروني"), 61, "14.2K"], [t("Phone", "الهاتف"), 29, "6.7K"]] },
      ]],
    },
  ];
}
