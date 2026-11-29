import type { Lang } from "@/lib/site";

export type HoodDict = {
  title: string;
  sub: string;
  label: string; // "Illustrative reference design"
  nodes: { name: string; role: string }[];
  note: string;
  caseLabel: string;
  caseHref: string;
  demoLabel: string;
  demoHref: string;
  assistantLabel: string;
  assistantHref: string;
  checkupLabel: string;
  checkupHref: string;
  points: { title: string; body: string }[];
};

export const hoodDicts: Record<Lang, HoodDict> = {
  en: {
    title: "Under the hood",
    sub: "This is the shape of a typical support-triage agent. It is a reference design to show how we think about reliability, not a client project.",
    label: "Illustrative reference design",
    nodes: [
      { name: "Webhook", role: "Receives the event" },
      { name: "n8n router", role: "Classifies and routes" },
      { name: "LLM step", role: "Drafts or extracts" },
      { name: "Validator", role: "Checks schema and rules" },
      { name: "Human gate", role: "Approves risky actions" },
      { name: "CRM update", role: "Writes the result" },
    ],
    note: "Failed validation never reaches the CRM. It goes to a person.",
    caseLabel: "See how this works in a real estate agency project",
    caseHref: "/cases/real-estate-lead-agent",
    demoLabel: "Or try the agent yourself in the live demo",
    demoHref: "/agent-demo",
    assistantLabel: "Ask the Tekbin assistant about pricing, process and security",
    assistantHref: "/assistant",
    checkupLabel: "Real estate agent? Take the free lead-handling checkup",
    checkupHref: "/lead-checkup",
    points: [
      { title: "Validate before you write", body: "Model output is treated as untrusted input. It is checked against a schema and business rules before any system of record is touched." },
      { title: "A person for the risky parts", body: "Refunds, deletions and anything irreversible wait for human approval until you decide otherwise." },
      { title: "Logged and retryable", body: "Every run leaves a trace, failures retry with backoff, and the ones that keep failing raise an alert." },
    ],
  },
  fa: {
    title: "پشت صحنه",
    sub: "این شکل یک ایجنت معمولی تریاژ پشتیبانی است. یک طرح مرجع است تا نگاه ما به پایداری را نشان بدهد، نه پروژه یک مشتری.",
    label: "طرح مرجع، صرفاً برای توضیح",
    nodes: [
      { name: "وب‌هوک", role: "رویداد را دریافت می‌کند" },
      { name: "روتر n8n", role: "دسته‌بندی و مسیریابی" },
      { name: "گام مدل زبانی", role: "پیش‌نویس یا استخراج" },
      { name: "اعتبارسنج", role: "طرح و قوانین را چک می‌کند" },
      { name: "تأیید انسانی", role: "اقدام‌های پرریسک" },
      { name: "به‌روزرسانی CRM", role: "نتیجه را می‌نویسد" },
    ],
    note: "خروجی ردشده هرگز به CRM نمی‌رسد؛ به یک آدم می‌رسد.",
    caseLabel: "ببینید در یک پروژه آژانس املاک چطور کار می‌کند",
    caseHref: "/fa/cases/real-estate-lead-agent",
    demoLabel: "یا خودتان در دموی زنده ایجنت را امتحان کنید",
    demoHref: "/fa/agent-demo",
    assistantLabel: "درباره‌ی قیمت، روند کار و امنیت از دستیار Tekbin بپرسید",
    assistantHref: "/fa/assistant",
    checkupLabel: "مشاور املاک هستید؟ چکاپ رایگان پاسخ‌گویی و پیگیری را بزنید",
    checkupHref: "/fa/lead-checkup",
    points: [
      { title: "اول اعتبارسنجی، بعد نوشتن", body: "خروجی مدل ورودی نامطمئن حساب می‌شود. قبل از دست‌زدن به هر سیستم اصلی، با طرح و قوانین کسب‌وکار چک می‌شود." },
      { title: "برای بخش‌های پرریسک، یک آدم", body: "بازپرداخت، حذف و هر کار برگشت‌ناپذیر تا وقتی خودتان تصمیم دیگری نگیرید منتظر تأیید انسان می‌ماند." },
      { title: "ثبت‌شده و قابل تکرار", body: "هر اجرا ردی می‌گذارد، خطاها با فاصله زمانی دوباره امتحان می‌شوند و آن‌هایی که مدام شکست می‌خورند هشدار می‌دهند." },
    ],
  },
};
