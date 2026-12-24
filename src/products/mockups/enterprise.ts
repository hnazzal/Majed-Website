// بيانات اصطناعية بالكامل لمعاينات توضيحية. لا أسماء جهات أو أشخاص حقيقيين.
import type { Mockup, T } from "@/products/mockups/types";

export function projects(t: T): Mockup[] {
  const nav = [t("Portfolio", "المحفظة"), t("Projects", "المشاريع"), t("Schedule", "الجدول الزمني"), t("Resources", "الموارد"), t("Risks", "المخاطر"), t("Reports", "التقارير")];
  const track = { chip: t("On track", "ضمن الخطة"), tone: "good" as const };
  const risk = { chip: t("At risk", "معرّض للخطر"), tone: "warn" as const };
  const late = { chip: t("Delayed", "متأخر"), tone: "bad" as const };
  const p = (n: string) => t(`Project ${n}`, `المشروع ${n}`);
  return [
    {
      title: t("Portfolio overview", "نظرة عامة على المحفظة"),
      caption: t("Portfolio dashboard", "لوحة متابعة المحفظة"),
      nav, active: 0,
      rows: [
        [{ k: "kpis", items: [[t("Active projects", "مشاريع نشطة"), "24", t("6 programs", "6 برامج")], [t("On track", "ضمن الخطة"), "17", "71%"], [t("Budget used", "الميزانية المصروفة"), "58%", t("of approved", "من المعتمد")], [t("Open risks", "مخاطر مفتوحة"), "9", t("3 high", "3 عالية")]] }],
        [
          { k: "table", title: t("Project status", "حالة المشاريع"), cols: [t("Project", "المشروع"), t("Status", "الحالة"), t("Progress", "الإنجاز")], rows: [[p("Atlas"), track, { bar: 74 }], [p("Cedar"), risk, { bar: 46 }], [p("Delta"), track, { bar: 62 }], [p("Harbor"), late, { bar: 31 }], [p("Orion"), track, { bar: 88 }]] },
          { k: "donut", title: t("By status", "حسب الحالة"), items: [[t("On track", "ضمن الخطة"), 71], [t("At risk", "معرّض للخطر"), 17], [t("Delayed", "متأخر"), 12]] },
        ],
      ],
    },
    {
      title: t("Delivery schedule", "جدول التسليم"),
      caption: t("Timeline and milestones", "الجدول الزمني والمراحل"),
      nav, active: 2,
      rows: [[{ k: "gantt", title: t("Program timeline", "الخط الزمني للبرنامج"), months: [t("Jan", "ك2"), t("Feb", "شباط"), t("Mar", "آذار"), t("Apr", "نيسان"), t("May", "أيار"), t("Jun", "حزيران")], rows: [[t("Discovery", "الاستكشاف"), 0, 18, 100], [t("Design", "التصميم"), 12, 24, 100], [t("Build: core", "البناء: الأساس"), 30, 38, 60], [t("Integration", "التكامل"), 52, 24, 25], [t("User testing", "اختبار المستخدمين"), 68, 20, 0], [t("Go-live", "الإطلاق"), 86, 14, 0]] }]],
    },
    {
      title: t("Resources and risks", "الموارد والمخاطر"),
      caption: t("Resource load and risk register", "حمل الموارد وسجل المخاطر"),
      nav, active: 3,
      rows: [[
        { k: "bars", title: t("Team capacity this month", "طاقة الفرق هذا الشهر"), items: [[t("Analysis", "التحليل"), 72, "72%"], [t("Engineering", "الهندسة"), 94, "94%"], [t("Quality", "الجودة"), 63, "63%"], [t("Infrastructure", "البنية التحتية"), 81, "81%"], [t("Change", "إدارة التغيير"), 45, "45%"]] },
        { k: "table", title: t("Top risks", "أهم المخاطر"), cols: [t("Risk", "الخطر"), t("Level", "المستوى")], rows: [[t("Vendor delivery date", "موعد تسليم المورد"), { chip: t("High", "عالٍ"), tone: "bad" }], [t("Test data readiness", "جاهزية بيانات الاختبار"), { chip: t("Medium", "متوسط"), tone: "warn" }], [t("Key skill availability", "توفر المهارات الأساسية"), { chip: t("Medium", "متوسط"), tone: "warn" }], [t("Scope change requests", "طلبات تغيير النطاق"), { chip: t("Low", "منخفض"), tone: "info" }]] },
      ]],
    },
  ];
}

export function support(t: T): Mockup[] {
  const nav = [t("Overview", "نظرة عامة"), t("Tickets", "التذاكر"), t("Board", "لوحة العمل"), t("Customers", "العملاء"), t("Knowledge", "المعرفة"), t("Reports", "التقارير")];
  const c = (n: number) => t(`Customer ${n}`, `العميل ${n}`);
  const open = { chip: t("Open", "مفتوحة"), tone: "info" as const };
  const wait = { chip: t("Waiting", "بانتظار العميل"), tone: "warn" as const };
  const urgent = { chip: t("Urgent", "عاجلة"), tone: "bad" as const };
  return [
    {
      title: t("Service overview", "نظرة عامة على الخدمة"),
      caption: t("Service desk dashboard", "لوحة مكتب الخدمة"),
      nav, active: 0,
      rows: [
        [{ k: "kpis", items: [[t("Open tickets", "تذاكر مفتوحة"), "42", t("8 new today", "8 جديدة اليوم")], [t("Due today", "مستحقة اليوم"), "11", t("2 urgent", "2 عاجلة")], [t("Within target", "ضمن الهدف"), "93%", t("this week", "هذا الأسبوع")], [t("Resolved", "تم حلها"), "128", t("this month", "هذا الشهر")]] }],
        [
          { k: "line", title: t("Tickets per week", "التذاكر أسبوعياً"), points: [38, 52, 47, 61, 44, 39, 49, 33], labels: ["1", "2", "3", "4", "5", "6", "7", "8"] },
          { k: "bars", title: t("By category", "حسب التصنيف"), items: [[t("Access", "الصلاحيات"), 64, "27"], [t("Application", "التطبيق"), 88, "37"], [t("Reports", "التقارير"), 41, "17"], [t("Other", "أخرى"), 22, "9"]] },
        ],
      ],
    },
    {
      title: t("Ticket workspace", "مساحة عمل التذكرة"),
      caption: t("Ticket conversation", "محادثة التذكرة"),
      nav, active: 1,
      rows: [[
        { k: "thread", title: t("TK-1042 · Report export does not finish", "TK-1042 · تصدير التقرير لا يكتمل"), messages: [[c(1), t("The monthly report stops while exporting.", "التقرير الشهري يتوقف أثناء التصدير.")], [t("Support agent", "موظف الدعم"), t("Thanks. Which period did you select?", "شكراً لك. ما الفترة التي اخترتها؟"), true], [c(1), t("The full last quarter.", "الربع الأخير كاملاً.")], [t("Support agent", "موظف الدعم"), t("Reproduced. We are preparing a fix.", "تمت إعادة إنتاج المشكلة ونعمل على حلها."), true]] },
        { k: "form", title: t("Ticket details", "تفاصيل التذكرة"), fields: [[t("Status", "الحالة"), t("In progress", "قيد المعالجة")], [t("Priority", "الأولوية"), t("High", "عالية")], [t("Team", "الفريق"), t("Application support", "دعم التطبيقات")], [t("Response target", "هدف الاستجابة"), t("2h 15m left", "متبقي 2س 15د")]], action: t("Send reply", "إرسال الرد") },
      ]],
    },
    {
      title: t("Work board", "لوحة العمل"),
      caption: t("Queue and priorities", "قوائم العمل والأولويات"),
      nav, active: 2,
      rows: [
        [{ k: "board", columns: [
          [t("New", "جديدة"), [[t("Password reset", "إعادة تعيين كلمة المرور"), c(2)], [t("Add a user", "إضافة مستخدم"), c(5)]]],
          [t("In progress", "قيد المعالجة"), [[t("Export issue", "مشكلة التصدير"), c(1)], [t("Slow search", "بطء البحث"), c(3)]]],
          [t("Waiting", "بانتظار العميل"), [[t("Missing details", "تفاصيل ناقصة"), c(4)]]],
          [t("Resolved", "تم الحل"), [[t("Print layout", "تنسيق الطباعة"), c(6)], [t("Login error", "خطأ الدخول"), c(2)]]],
        ] }],
        [{ k: "table", title: t("Needs attention", "تحتاج متابعة"), cols: [t("Ticket", "التذكرة"), t("Customer", "العميل"), t("Status", "الحالة")], rows: [["TK-1042", c(1), urgent], ["TK-1038", c(3), open], ["TK-1031", c(4), wait]] }],
      ],
    },
  ];
}
