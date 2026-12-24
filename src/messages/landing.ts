// محتوى صفحات الخدمات. يُقرأ على الخادم فقط. لا أرقام أو عملاء أو ادعاءات غير مثبتة؛
// حالات الاستخدام أمثلة توضيحية وليست مشاريع منفّذة.
import type { Locale } from "@/i18n/types";
import type { ServiceId } from "@/lib/consultation/types";

export const LANDING_SLUGS = [
  "banking-fintech",
  "web-mobile-apps",
  "process-automation",
  "startup-mvp",
  "digital-transformation",
] as const;
export type LandingSlug = (typeof LANDING_SLUGS)[number];

type Pair = [string, string];

export type LandingCopy = {
  name: string;
  heading: string;
  lead: string;
  challenges: Pair[];
  audience: string[];
  outcomes: string[];
  approach: Pair[];
  capabilities: string[];
  useCases: Pair[];
  faq: Pair[];
};

export const landing: Record<
  LandingSlug,
  { service: ServiceId; related: string[]; ar: LandingCopy; en: LandingCopy }
> = {
  "banking-fintech": {
    service: "banking-advisory",
    related: ["/solutions/process-automation", "/solutions/data-management", "/solutions/cybersecurity"],
    en: {
      name: "Banking & Financial Technology Advisory",
      heading: "Banking technology decisions, grounded in how your operation works.",
      lead: "Advisory for banks and financial institutions that need to modernize processes, systems and controls without losing sight of governance.",
      challenges: [
        ["Processes that outgrew the systems", "Manual steps, spreadsheets and workarounds sit between departments and the core system."],
        ["Requirements that are hard to pin down", "Business teams and vendors describe the same need differently, and scope drifts."],
        ["Change under control obligations", "Every improvement has to respect approvals, segregation of duties and audit trails."],
      ],
      audience: ["Banks", "Microfinance and finance companies", "Payment and fintech companies", "Internal audit, risk and operations teams"],
      outcomes: ["Requirements that business and technology read the same way", "Fewer manual handovers in priority processes", "Clearer ownership of controls and exceptions", "A roadmap ordered by value and risk"],
      approach: [
        ["Understand", "Map the current process, systems, roles and control points."],
        ["Assess", "Identify gaps, risks and quick improvements with your teams."],
        ["Define", "Document requirements, target process and acceptance criteria."],
        ["Support delivery", "Follow vendor or internal delivery, testing and go-live."],
      ],
      capabilities: ["Banking process automation and operations", "Banking system requirements and improvement", "Governance and internal controls advisory", "Testing and acceptance planning", "Data and reporting requirements"],
      useCases: [
        ["Account opening", "Reviewing the journey from application to activation to remove repeated data entry."],
        ["Approval limits", "Turning paper or email approvals into a tracked workflow with clear authority levels."],
        ["System replacement", "Preparing requirements and evaluation criteria before selecting a new platform."],
      ],
      faq: [
        ["Do you replace our core banking vendor?", "No. We help you define what you need, assess options and follow delivery, whether the work is done by your vendor, your team or ours."],
        ["Can you work with only one process?", "Yes. A single, well-chosen process is often the best first phase."],
        ["How do you handle confidential information?", "Confidentiality, access and data handling are set out in a written agreement for the project before any work on internal material."],
      ],
    },
    ar: {
      name: "استشارات التقنية المصرفية والمالية",
      heading: "قرارات تقنية مصرفية مبنية على واقع عملياتكم.",
      lead: "استشارات للبنوك والمؤسسات المالية التي تحتاج إلى تطوير الإجراءات والأنظمة والضوابط دون التفريط بالحوكمة.",
      challenges: [
        ["إجراءات سبقت الأنظمة", "خطوات يدوية وجداول وحلول مؤقتة تفصل بين الدوائر والنظام المصرفي الأساسي."],
        ["متطلبات يصعب ضبطها", "يصف فريق الأعمال والمورّد الحاجة نفسها بطرق مختلفة، فيتوسع النطاق دون تخطيط."],
        ["تغيير ضمن التزامات رقابية", "كل تحسين يجب أن يراعي الصلاحيات وفصل المهام وسجلات التدقيق."],
      ],
      audience: ["البنوك", "شركات التمويل والتمويل الأصغر", "شركات الدفع والتقنية المالية", "فرق التدقيق الداخلي والمخاطر والعمليات"],
      outcomes: ["متطلبات يقرؤها فريق الأعمال والتقنية بالمعنى نفسه", "تقليل التسليم اليدوي في العمليات ذات الأولوية", "وضوح أكبر في مسؤولية الضوابط والاستثناءات", "خارطة طريق مرتبة حسب القيمة والمخاطر"],
      approach: [
        ["الفهم", "رسم الإجراء الحالي والأنظمة والأدوار ونقاط الرقابة."],
        ["التقييم", "تحديد الفجوات والمخاطر والتحسينات السريعة مع فرقكم."],
        ["التعريف", "توثيق المتطلبات والإجراء المستهدف ومعايير القبول."],
        ["دعم التنفيذ", "متابعة تنفيذ المورّد أو الفريق الداخلي والفحص والإطلاق."],
      ],
      capabilities: ["أتمتة الإجراءات والعمليات المصرفية", "متطلبات الأنظمة المصرفية وتطويرها", "استشارات الحوكمة والرقابة الداخلية", "تخطيط الفحص والقبول", "متطلبات البيانات والتقارير"],
      useCases: [
        ["فتح الحساب", "مراجعة الرحلة من تقديم الطلب حتى التفعيل لإزالة إدخال البيانات المكرر."],
        ["صلاحيات الموافقة", "تحويل الموافقات الورقية أو عبر البريد إلى مسار متتبَّع بمستويات صلاحية واضحة."],
        ["استبدال نظام", "إعداد المتطلبات ومعايير التقييم قبل اختيار منصة جديدة."],
      ],
      faq: [
        ["هل تحلّون محل مورّد النظام المصرفي لدينا؟", "لا. نساعدكم على تحديد ما تحتاجونه وتقييم الخيارات ومتابعة التنفيذ، سواء نفّذه المورّد أو فريقكم أو فريقنا."],
        ["هل يمكن العمل على إجراء واحد فقط؟", "نعم. غالباً ما يكون إجراء واحد مختار بعناية أفضل مرحلة أولى."],
        ["كيف تتعاملون مع المعلومات السرية؟", "تُحدَّد السرية والصلاحيات والتعامل مع البيانات باتفاقية مكتوبة خاصة بالمشروع قبل أي عمل على مواد داخلية."],
      ],
    },
  },
  "web-mobile-apps": {
    service: "development-customization",
    related: ["/solutions/startup-mvp", "/solutions/customization", "/solutions/quality-assurance"],
    en: {
      name: "Web & Mobile Application Development",
      heading: "Web and mobile applications people can actually use.",
      lead: "We design and build applications around your users and your operation, in Arabic and English, starting with what matters most.",
      challenges: [
        ["An idea without a clear scope", "It is hard to get a meaningful estimate before the features and users are defined."],
        ["An app that no longer fits", "The current system is slow, difficult to change or unfriendly on phones."],
        ["Arabic as an afterthought", "Right-to-left layouts and Arabic content are added late and feel broken."],
      ],
      audience: ["Companies serving customers online", "Government and public-sector service teams", "SMEs replacing manual work", "Founders and individuals with a product idea"],
      outcomes: ["A first release focused on real user tasks", "An interface that works well on phones and desktops", "Arabic and English designed together", "Code and documentation that can be extended"],
      approach: [
        ["Discover", "Agree on users, main journeys and what the first release must do."],
        ["Design", "Prototype the key screens and confirm them before building."],
        ["Build and test", "Deliver in increments you can review, with testing along the way."],
        ["Launch and improve", "Release, observe how it is used and plan the next increment."],
      ],
      capabilities: ["Product and UX design", "Web platforms and portals", "iOS and Android applications", "Integrations with existing systems and payment providers", "Maintenance and enhancement"],
      useCases: [
        ["Customer portal", "Requests, status tracking and documents in one place."],
        ["Field team app", "Capturing visits or inspections on a phone instead of paper."],
        ["Booking or ordering", "A clear mobile journey from choice to confirmation."],
      ],
      faq: [
        ["Do I need a full specification before contacting you?", "No. A short description of the problem and the users is enough to start the conversation."],
        ["Web app or mobile app first?", "It depends on where your users are and what the app needs from the phone. We compare both during discovery."],
        ["How is cost estimated?", "From the agreed scope. We can split the work into phases so that decisions are made step by step."],
      ],
    },
    ar: {
      name: "تطوير تطبيقات الويب والموبايل",
      heading: "تطبيقات ويب وموبايل يسهل على الناس استخدامها.",
      lead: "نصمّم ونطوّر التطبيقات حول مستخدميكم وطريقة عملكم، بالعربية والإنجليزية، بدءاً بالأهم.",
      challenges: [
        ["فكرة دون نطاق واضح", "يصعب الحصول على تقدير مفيد قبل تحديد المستخدمين والخصائص."],
        ["تطبيق لم يعد مناسباً", "النظام الحالي بطيء أو صعب التعديل أو غير مريح على الهاتف."],
        ["العربية كإضافة متأخرة", "يُضاف الاتجاه من اليمين والمحتوى العربي في النهاية فيبدو مكسوراً."],
      ],
      audience: ["الشركات التي تخدم عملاءها إلكترونياً", "فرق الخدمات في الجهات الحكومية والعامة", "الشركات الصغيرة والمتوسطة التي تستبدل العمل اليدوي", "المؤسسون والأفراد أصحاب أفكار المنتجات"],
      outcomes: ["إصدار أول يركّز على مهام المستخدم الفعلية", "واجهة تعمل جيداً على الهاتف والحاسوب", "تصميم العربية والإنجليزية معاً", "برمجيات وتوثيق قابلة للتوسعة"],
      approach: [
        ["الاستكشاف", "الاتفاق على المستخدمين والرحلات الأساسية ومتطلبات الإصدار الأول."],
        ["التصميم", "نموذج أولي للشاشات المهمة واعتماده قبل البرمجة."],
        ["التطوير والفحص", "تسليم على دفعات يمكنكم مراجعتها، مع فحص مستمر."],
        ["الإطلاق والتحسين", "إطلاق ثم متابعة الاستخدام وتخطيط الدفعة التالية."],
      ],
      capabilities: ["تصميم المنتج وتجربة المستخدم", "المنصات والبوابات الإلكترونية", "تطبيقات iOS وAndroid", "الربط مع الأنظمة الحالية ومزوّدي الدفع", "الصيانة والتطوير"],
      useCases: [
        ["بوابة العملاء", "الطلبات ومتابعة حالتها والوثائق في مكان واحد."],
        ["تطبيق الفرق الميدانية", "تسجيل الزيارات أو الكشوفات على الهاتف بدل الورق."],
        ["الحجز أو الطلب", "رحلة واضحة على الموبايل من الاختيار حتى التأكيد."],
      ],
      faq: [
        ["هل أحتاج إلى وثيقة متطلبات كاملة قبل التواصل؟", "لا. يكفي وصف قصير للمشكلة والمستخدمين لنبدأ الحديث."],
        ["تطبيق ويب أم موبايل أولاً؟", "يعتمد على مكان وجود المستخدمين وما يحتاجه التطبيق من الهاتف. نقارن الخيارين خلال الاستكشاف."],
        ["كيف تُقدَّر التكلفة؟", "بناءً على النطاق المتفق عليه، ويمكن تقسيم العمل إلى مراحل حتى تُتخذ القرارات خطوة بخطوة."],
      ],
    },
  },
  "process-automation": {
    service: "business-process-automation",
    related: ["/solutions/digital-transformation", "/solutions/ai", "/solutions/dashboards"],
    en: {
      name: "Business Process Automation",
      heading: "Less chasing, clearer ownership, work that moves.",
      lead: "We turn repetitive requests, approvals and handovers into tracked workflows, after simplifying them first.",
      challenges: [
        ["Work lost in email and chat", "Nobody is sure who holds a request or when it will be done."],
        ["The same data typed twice", "Information is copied between files and systems, and errors follow."],
        ["Reporting by hand", "Teams spend time collecting status instead of acting on it."],
      ],
      audience: ["Operations, finance and HR teams", "Government and public-sector departments", "Banks and financial institutions", "Growing SMEs"],
      outcomes: ["A visible status and owner for every request", "Fewer manual copies between systems", "Consistent approval rules", "Data you can report on as work happens"],
      approach: [
        ["Choose", "Pick a process with real volume and a clear owner."],
        ["Simplify", "Remove unnecessary steps before automating anything."],
        ["Automate", "Build forms, rules, notifications and integrations."],
        ["Measure", "Agree on what to measure, then compare before and after."],
      ],
      capabilities: ["Process mapping and redesign", "Workflow and approval automation", "System integration", "Document and data capture, with AI where it helps", "Operational dashboards"],
      useCases: [
        ["Purchase requests", "From request to approval to order, with limits and history."],
        ["Employee onboarding", "Tasks across departments started from one form."],
        ["Customer complaints", "Assignment, deadlines and escalation in one queue."],
      ],
      faq: [
        ["Which process should we start with?", "One that is frequent, rule-based and painful enough that people will adopt the change."],
        ["Do we need to replace our systems?", "Often not. Automation can connect to existing systems where they allow it."],
        ["Is AI required?", "No. Many processes need clear rules more than AI. We suggest it only where it adds something."],
      ],
    },
    ar: {
      name: "أتمتة إجراءات الأعمال",
      heading: "متابعة أقل، ومسؤولية أوضح، وعمل يسير.",
      lead: "نحوّل الطلبات والموافقات والتسليمات المتكررة إلى مسارات متتبَّعة، بعد تبسيطها أولاً.",
      challenges: [
        ["عمل يضيع بين البريد والمحادثات", "لا أحد متأكد عند من الطلب أو متى سينجز."],
        ["البيانات نفسها تُدخل مرتين", "تُنسخ المعلومات بين الملفات والأنظمة فتتسلل الأخطاء."],
        ["تقارير يدوية", "تقضي الفرق وقتها في جمع الحالة بدل التصرف بناءً عليها."],
      ],
      audience: ["فرق العمليات والمالية والموارد البشرية", "دوائر الجهات الحكومية والعامة", "البنوك والمؤسسات المالية", "الشركات الصغيرة والمتوسطة المتنامية"],
      outcomes: ["حالة ومسؤول ظاهران لكل طلب", "نسخ يدوي أقل بين الأنظمة", "قواعد موافقة موحّدة", "بيانات قابلة للتقرير أثناء سير العمل"],
      approach: [
        ["الاختيار", "إجراء متكرر فعلاً وله مالك واضح."],
        ["التبسيط", "إزالة الخطوات غير الضرورية قبل أي أتمتة."],
        ["الأتمتة", "بناء النماذج والقواعد والإشعارات والربط."],
        ["القياس", "الاتفاق على ما سنقيسه ثم المقارنة قبل وبعد."],
      ],
      capabilities: ["رسم الإجراءات وإعادة تصميمها", "أتمتة مسارات العمل والموافقات", "ربط الأنظمة", "التقاط الوثائق والبيانات، مع الذكاء الاصطناعي حيث يفيد", "لوحات متابعة تشغيلية"],
      useCases: [
        ["طلبات الشراء", "من الطلب إلى الموافقة إلى أمر الشراء، مع الصلاحيات والسجل."],
        ["التحاق موظف جديد", "مهام عدة دوائر تنطلق من نموذج واحد."],
        ["شكاوى العملاء", "توزيع ومواعيد وتصعيد في قائمة واحدة."],
      ],
      faq: [
        ["بأي إجراء نبدأ؟", "بإجراء متكرر تحكمه قواعد ومزعج بما يكفي ليتبنى الناس التغيير."],
        ["هل يجب استبدال أنظمتنا؟", "غالباً لا. يمكن للأتمتة أن ترتبط بالأنظمة الحالية إذا كانت تسمح بذلك."],
        ["هل الذكاء الاصطناعي ضروري؟", "لا. كثير من الإجراءات تحتاج قواعد واضحة أكثر من الذكاء الاصطناعي، ولا نقترحه إلا حيث يضيف شيئاً."],
      ],
    },
  },
  "startup-mvp": {
    service: "startup-mvp",
    related: ["/solutions/web-mobile-apps", "/solutions/consultation", "/solutions/ai"],
    en: {
      name: "Startup & MVP Development",
      heading: "Test the idea before you build everything.",
      lead: "For founders and individuals: we help turn an idea into a focused first version that real users can try.",
      challenges: [
        ["Too many features", "The first version grows until it is expensive and late."],
        ["No technical partner", "It is difficult to judge options, estimates and risks alone."],
        ["Uncertain budget", "You do not yet know what is realistic for your means."],
      ],
      audience: ["Startup founders", "Individuals with a product idea", "SMEs testing a new service", "Innovation teams inside larger organizations"],
      outcomes: ["A clear statement of the problem and first users", "A short, prioritized feature list", "A usable version to test with people", "Evidence to decide what to do next"],
      approach: [
        ["Frame", "Define the problem, the user and the riskiest assumption."],
        ["Prioritize", "Keep only what is needed to test that assumption."],
        ["Build", "Create a clickable prototype or a lean working product."],
        ["Learn", "Gather feedback and decide whether to adjust, extend or stop."],
      ],
      capabilities: ["Idea shaping and scoping", "Clickable prototypes", "Lean web and mobile builds", "Third-party services to avoid building what already exists", "Roadmap for the next phase"],
      useCases: [
        ["Marketplace idea", "Start with one category and a simple request flow."],
        ["Service business", "Online booking and payment before a full platform."],
        ["AI assistant", "A narrow task with real content, checked by people."],
      ],
      faq: [
        ["I only have an idea. Is that enough?", "Yes. The first conversation is about understanding it and exploring practical options."],
        ["What if my budget is limited?", "Tell us. We can discuss a smaller first phase or alternatives. Not every scope fits every budget, and we will say so."],
        ["Who owns the product?", "Intellectual property ownership of code and materials is set out in the written agreement for each project."],
      ],
    },
    ar: {
      name: "تطوير المنتجات الأولية للمشاريع الناشئة",
      heading: "اختبر فكرتك قبل أن تبني كل شيء.",
      lead: "للمؤسسين والأفراد: نساعد على تحويل الفكرة إلى نسخة أولى مركّزة يستطيع مستخدمون حقيقيون تجربتها.",
      challenges: [
        ["خصائص أكثر من اللازم", "تكبر النسخة الأولى حتى تصبح مكلفة ومتأخرة."],
        ["لا شريك تقني", "يصعب تقييم الخيارات والتقديرات والمخاطر وحدك."],
        ["ميزانية غير واضحة", "لا تعرف بعد ما الواقعي ضمن إمكاناتك."],
      ],
      audience: ["مؤسسو المشاريع الناشئة", "الأفراد أصحاب أفكار المنتجات", "الشركات الصغيرة التي تختبر خدمة جديدة", "فرق الابتكار داخل المؤسسات الأكبر"],
      outcomes: ["صياغة واضحة للمشكلة والمستخدم الأول", "قائمة قصيرة من الخصائص مرتبة بالأولوية", "نسخة قابلة للاستخدام تجرَّب مع الناس", "معطيات تساعدك على قرار الخطوة التالية"],
      approach: [
        ["التأطير", "تحديد المشكلة والمستخدم وأخطر افتراض."],
        ["الأولويات", "الإبقاء على ما يلزم لاختبار ذلك الافتراض فقط."],
        ["البناء", "نموذج تفاعلي أو منتج عامل بحدّه الأدنى."],
        ["التعلّم", "جمع الملاحظات ثم القرار: تعديل أو توسيع أو توقف."],
      ],
      capabilities: ["بلورة الفكرة وتحديد النطاق", "نماذج أولية تفاعلية", "تطوير ويب وموبايل بحدّه الأدنى", "الاستفادة من خدمات جاهزة بدل بناء الموجود", "خارطة طريق للمرحلة التالية"],
      useCases: [
        ["فكرة سوق إلكتروني", "البدء بفئة واحدة ومسار طلب بسيط."],
        ["مشروع خدمي", "حجز ودفع إلكتروني قبل بناء منصة كاملة."],
        ["مساعد ذكي", "مهمة محددة بمحتوى حقيقي ومراجعة بشرية."],
      ],
      faq: [
        ["لدي فكرة فقط، هل يكفي ذلك؟", "نعم. المحادثة الأولى لفهم الفكرة واستكشاف الخيارات العملية."],
        ["ماذا لو كانت ميزانيتي محدودة؟", "أخبرنا. يمكن مناقشة مرحلة أولى أصغر أو بدائل. ليس كل نطاق يناسب كل ميزانية، وسنقول ذلك بوضوح."],
        ["من يملك المنتج؟", "تُحدَّد ملكية البرمجيات والمواد في اتفاقية مكتوبة قبل بدء العمل."],
      ],
    },
  },
  "digital-transformation": {
    service: "digital-transformation",
    related: ["/solutions/consultation", "/solutions/process-automation", "/solutions/data-management"],
    en: {
      name: "Digital Transformation Consulting",
      heading: "Transformation that starts with priorities, not with tools.",
      lead: "We help organizations decide what to change, in which order, and how to know it is working.",
      challenges: [
        ["Many initiatives, little direction", "Projects run in parallel without a shared view of value."],
        ["Tools bought before problems defined", "New systems are added but the work stays the same."],
        ["People left out", "Change stalls when users are not involved early."],
      ],
      audience: ["Large enterprises", "Government and public-sector organizations", "Banks and financial institutions", "SMEs planning their next stage"],
      outcomes: ["Agreed priorities tied to business goals", "A phased roadmap with decision points", "Named owners and measures for each initiative", "A realistic view of effort and dependencies"],
      approach: [
        ["Assess", "Review goals, processes, systems, data and skills."],
        ["Prioritize", "Rank initiatives by value, effort and risk."],
        ["Plan", "Set phases, owners, measures and governance."],
        ["Accompany", "Support delivery and adjust as results appear."],
      ],
      capabilities: ["Technology and digital strategy", "Current-state and readiness assessment", "Solution architecture", "Vendor and option evaluation", "Program governance"],
      useCases: [
        ["Digital services roadmap", "Ordering services by demand and readiness."],
        ["Legacy modernization", "Choosing what to keep, wrap or replace."],
        ["Data foundation", "Agreeing on sources and ownership before analytics."],
      ],
      faq: [
        ["Do you only advise, or also deliver?", "Both are possible. You can use our roadmap with your own teams or vendors."],
        ["Is it only for large organizations?", "No. The same questions apply to a small company, with a much lighter process."],
        ["How long does an assessment take?", "It depends on scope. We agree on it with you before starting."],
      ],
    },
    ar: {
      name: "استشارات التحول الرقمي",
      heading: "تحوّل يبدأ من الأولويات لا من الأدوات.",
      lead: "نساعد المؤسسات على تحديد ما يجب تغييره، وبأي ترتيب، وكيف تعرف أنه ينجح.",
      challenges: [
        ["مبادرات كثيرة واتجاه غير واضح", "تسير المشاريع بالتوازي دون رؤية مشتركة للقيمة."],
        ["أدوات تُشترى قبل تعريف المشكلة", "تُضاف أنظمة جديدة ويبقى العمل كما هو."],
        ["الناس خارج الصورة", "يتعثر التغيير عندما لا يُشرك المستخدمون مبكراً."],
      ],
      audience: ["المؤسسات الكبرى", "الجهات الحكومية والقطاع العام", "البنوك والمؤسسات المالية", "الشركات الصغيرة والمتوسطة التي تخطط لمرحلتها التالية"],
      outcomes: ["أولويات متفق عليها ومرتبطة بأهداف العمل", "خارطة طريق مرحلية بنقاط قرار", "مسؤول ومقياس لكل مبادرة", "تصور واقعي للجهد والاعتماديات"],
      approach: [
        ["التقييم", "مراجعة الأهداف والإجراءات والأنظمة والبيانات والمهارات."],
        ["الأولويات", "ترتيب المبادرات حسب القيمة والجهد والمخاطر."],
        ["التخطيط", "تحديد المراحل والمسؤولين والمقاييس والحوكمة."],
        ["المرافقة", "دعم التنفيذ والتعديل مع ظهور النتائج."],
      ],
      capabilities: ["الاستراتيجية التقنية والرقمية", "تقييم الوضع الحالي والجاهزية", "هندسة الحلول", "تقييم المورّدين والخيارات", "حوكمة البرامج"],
      useCases: [
        ["خارطة الخدمات الرقمية", "ترتيب الخدمات حسب الطلب والجاهزية."],
        ["تحديث الأنظمة القديمة", "تحديد ما يبقى وما يُغلَّف وما يُستبدل."],
        ["أساس البيانات", "الاتفاق على المصادر والملكية قبل التحليلات."],
      ],
      faq: [
        ["هل تقدمون الاستشارة فقط أم التنفيذ أيضاً؟", "الخياران ممكنان. يمكنكم تنفيذ خارطة الطريق بفرقكم أو مع مورّديكم."],
        ["هل الخدمة للمؤسسات الكبيرة فقط؟", "لا. الأسئلة نفسها تنطبق على الشركة الصغيرة، بإجراءات أخف بكثير."],
        ["كم يستغرق التقييم؟", "يعتمد على النطاق، ونتفق عليه معكم قبل البدء."],
      ],
    },
  },
};

export const getLanding = (slug: LandingSlug, locale: Locale) => landing[slug][locale];
