// صفحات العلامة. حقائق مؤكدة فقط: لا سنة تأسيس ولا مكاتب ولا عملاء.
import type { Locale } from "@/i18n/types";

type Pair = [string, string];

export type BrandContent = {
  labels: {
    home: string;
    solutions: string;
    challenges: string;
    audience: string;
    outcomes: string;
    approach: string;
    capabilities: string;
    useCases: string;
    useCasesNote: string;
    faq: string;
    related: string;
    cta: string;
    ctaHeading: string;
    ctaText: string;
  };
  about: {
    name: string;
    heading: string;
    lead: string;
    sections: { title: string; paragraphs: string[] }[];
    audienceTitle: string;
    audience: Pair[];
  };
  how: { name: string; heading: string; lead: string; steps: Pair[]; principlesTitle: string; principles: Pair[] };
  faq: { name: string; heading: string; lead: string; items: Pair[] };
};

export const brand: Record<Locale, BrandContent> = {
  en: {
    labels: {
      home: "Home",
      solutions: "Solutions",
      challenges: "Challenges we help with",
      audience: "Who it is for",
      outcomes: "What you should expect to get",
      approach: "Our proposed approach",
      capabilities: "Capabilities",
      useCases: "Practical use cases",
      useCasesNote: "Illustrative examples, not client case studies.",
      faq: "Frequently asked questions",
      related: "Related services",
      cta: "Discuss your project",
      ctaHeading: "Start with a conversation.",
      ctaText: "Describe the challenge or idea. We will explore practical options together.",
    },
    about: {
      name: "About NUNCERA",
      heading: "A technology partner that starts from your outcome.",
      lead: "NUNCERA is a full-service technology partner covering consulting, software, data, artificial intelligence, infrastructure and cybersecurity.",
      sections: [
        { title: "What we do", paragraphs: ["We help define the problem, choose a practical option, deliver it and improve it. You can engage us for advice only, for delivery, or for both.", "Our work is presented in Arabic and English."] },
        { title: "Where we focus", paragraphs: ["We welcome projects from Jordan, Saudi Arabia, the United Arab Emirates and across the GCC."] },
        { title: "Capabilities and track record", paragraphs: ["The services described on this website are capabilities we offer. They are not a list of past clients or completed projects."] },
        { title: "What we believe", paragraphs: ["Technology is worth its cost when it changes something you can observe. Uncertainty about budget should not stop a first conversation, and an honest answer about what fits is part of the service."] },
      ],
      audienceTitle: "Who we work with",
      audience: [
        ["Large enterprises", "Modernization, integration and data across departments."],
        ["Banks and financial institutions", "Process, system and control requirements."],
        ["Government and public sector", "Digital services, data and secure infrastructure."],
        ["Small and medium businesses", "Practical systems that replace manual work."],
        ["Startups and entrepreneurs", "A focused first version and a path forward."],
        ["Individuals", "Help shaping a technology idea or solving a business challenge."],
      ],
    },
    how: {
      name: "How We Work",
      heading: "Understand, explore, define, deliver, measure, scale.",
      lead: "Six steps that keep decisions visible. Their depth is adjusted to the size of the work.",
      steps: [
        ["Understand", "We listen to your goals, users, constraints and current situation."],
        ["Explore", "We compare practical options, including simpler ones and doing less first."],
        ["Define", "We agree on scope, phases, responsibilities and how success will be judged, in writing."],
        ["Deliver", "We build or implement in increments that you can review."],
        ["Measure", "We check results against what was agreed."],
        ["Scale", "We extend what works, when it makes sense for you."],
      ],
      principlesTitle: "What you can expect",
      principles: [
        ["Phased delivery", "Each phase ends with a decision, not an assumption."],
        ["Budget-aware choices", "We discuss alternatives that fit your means, and say when a scope does not."],
        ["Clear ownership", "Confidentiality, intellectual property, scope and commercial terms are set in a written agreement for each project."],
      ],
    },
    faq: {
      name: "Frequently Asked Questions",
      heading: "Straight answers before you contact us.",
      lead: "If your question is not here, ask it in the consultation form.",
      items: [
        ["What does NUNCERA do?", "Technology consulting, software, web and mobile applications, automation, data and dashboards, artificial intelligence, banking advisory, infrastructure and cybersecurity."],
        ["Who do you work with?", "Enterprises, banks and financial institutions, government and public-sector organizations, small and medium businesses, startups, entrepreneurs and individuals."],
        ["Which countries do you serve?", "We welcome projects from Jordan, Saudi Arabia, the UAE and the wider GCC."],
        ["What if I am not sure about my budget?", "Start with a conversation. You can choose “Prefer to Discuss” in the form. We can explore phases and alternatives, although not every scope fits every budget."],
        ["Do I need a technical specification?", "No. A description of what you want to achieve is enough to begin."],
        ["How are confidentiality, ownership, scope and commercial terms set?", "By a written agreement for each project covering confidentiality, intellectual property ownership, scope and commercial terms. Nothing on this website replaces it."],
        ["How do I start?", "Send the consultation form or email info@nuncera.tech."],
      ],
    },
  },
  ar: {
    labels: {
      home: "الرئيسية",
      solutions: "حلولنا",
      challenges: "تحديات نساعد فيها",
      audience: "لمن هذه الخدمة",
      outcomes: "ما الذي تتوقع الحصول عليه",
      approach: "منهجيتنا المقترحة",
      capabilities: "القدرات",
      useCases: "حالات استخدام عملية",
      useCasesNote: "أمثلة توضيحية وليست دراسات حالة لعملاء.",
      faq: "أسئلة شائعة",
      related: "خدمات ذات صلة",
      cta: "ناقش مشروعك",
      ctaHeading: "ابدأ بمحادثة.",
      ctaText: "صف لنا التحدي أو الفكرة، ولنستكشف الخيارات العملية معاً.",
    },
    about: {
      name: "من نحن",
      heading: "شريك تقني يبدأ من النتيجة التي تريدها.",
      lead: "NUNCERA شريك تقني متكامل يغطي الاستشارات والبرمجيات والبيانات والذكاء الاصطناعي والبنية التحتية والأمن السيبراني.",
      sections: [
        { title: "ماذا نقدّم", paragraphs: ["نساعد على تعريف المشكلة واختيار حل عملي وتنفيذه وتحسينه. يمكنك الاستعانة بنا للاستشارة فقط، أو للتنفيذ، أو لكليهما.", "نعمل ونقدّم مخرجاتنا بالعربية والإنجليزية."] },
        { title: "أين نركّز", paragraphs: ["نرحب بالمشاريع من الأردن والسعودية والإمارات وسائر دول الخليج العربي."] },
        { title: "القدرات وسجل الأعمال", paragraphs: ["الخدمات الموصوفة في هذا الموقع قدرات نقدّمها، وليست قائمة بعملاء سابقين أو مشاريع منفّذة."] },
        { title: "ما نؤمن به", paragraphs: ["تستحق التقنية كلفتها عندما تغيّر شيئاً يمكنك ملاحظته. عدم وضوح الميزانية لا يجب أن يمنع المحادثة الأولى، والإجابة الصادقة عمّا يناسبك جزء من الخدمة."] },
      ],
      audienceTitle: "مع من نعمل",
      audience: [
        ["المؤسسات الكبرى", "التحديث والربط والبيانات بين الدوائر."],
        ["البنوك والمؤسسات المالية", "متطلبات الإجراءات والأنظمة والضوابط."],
        ["الجهات الحكومية والقطاع العام", "الخدمات الرقمية والبيانات والبنية الآمنة."],
        ["الشركات الصغيرة والمتوسطة", "أنظمة عملية تحل محل العمل اليدوي."],
        ["المشاريع الناشئة ورواد الأعمال", "نسخة أولى مركّزة ومسار للتقدم."],
        ["الأفراد", "المساعدة في بلورة فكرة تقنية أو حل تحدٍّ في العمل."],
      ],
    },
    how: {
      name: "كيف نعمل",
      heading: "نفهم، نستكشف، نحدّد، ننفّذ، نقيس، نتوسّع.",
      lead: "ست خطوات تُبقي القرارات واضحة، ويتناسب عمقها مع حجم العمل.",
      steps: [
        ["الفهم", "نستمع إلى أهدافك ومستخدميك والقيود والوضع الحالي."],
        ["الاستكشاف", "نقارن الخيارات العملية، ومنها الأبسط والبدء بأقل."],
        ["التحديد", "نتفق كتابةً على النطاق والمراحل والمسؤوليات ومعيار النجاح."],
        ["التنفيذ", "نبني أو نطبّق على دفعات يمكنك مراجعتها."],
        ["القياس", "نقارن النتائج بما اتفقنا عليه."],
        ["التوسّع", "نوسّع ما ينجح عندما يكون ذلك منطقياً لك."],
      ],
      principlesTitle: "ما الذي تتوقعه",
      principles: [
        ["تنفيذ على مراحل", "كل مرحلة تنتهي بقرار لا بافتراض."],
        ["خيارات تراعي الميزانية", "نناقش بدائل تناسب إمكاناتك، ونقول بوضوح متى لا يناسبها النطاق."],
        ["ملكية واضحة", "تُحدَّد السرية والملكية الفكرية والنطاق والشروط التجارية باتفاقية مكتوبة لكل مشروع."],
      ],
    },
    faq: {
      name: "الأسئلة الشائعة",
      heading: "إجابات مباشرة قبل أن تتواصل معنا.",
      lead: "إذا لم تجد سؤالك هنا، اكتبه في نموذج الاستشارة.",
      items: [
        ["ماذا تقدّم NUNCERA؟", "الاستشارات التقنية، البرمجيات، تطبيقات الويب والموبايل، الأتمتة، البيانات ولوحات المعلومات، الذكاء الاصطناعي، الاستشارات المصرفية، البنية التحتية والأمن السيبراني."],
        ["مع من تعملون؟", "المؤسسات الكبرى، البنوك والمؤسسات المالية، الجهات الحكومية، الشركات الصغيرة والمتوسطة، المشاريع الناشئة، رواد الأعمال والأفراد."],
        ["ما الدول التي تخدمونها؟", "نرحب بالمشاريع من الأردن والسعودية والإمارات وسائر دول الخليج."],
        ["ماذا لو لم أكن متأكداً من ميزانيتي؟", "ابدأ بمحادثة. يمكنك اختيار «أفضّل مناقشتها» في النموذج. نستكشف معك المراحل والبدائل، مع أن ليس كل نطاق يناسب كل ميزانية."],
        ["هل أحتاج إلى وثيقة فنية؟", "لا. يكفي وصف ما تريد تحقيقه لنبدأ."],
        ["كيف تُحدَّد السرية والملكية والنطاق والشروط التجارية؟", "باتفاقية مكتوبة خاصة بكل مشروع، تشمل السرية وملكية الحقوق الفكرية والنطاق والشروط التجارية، ولا يغني محتوى الموقع عنها."],
        ["كيف أبدأ؟", "أرسل نموذج الاستشارة أو راسلنا على info@nuncera.tech."],
      ],
    },
  },
};
