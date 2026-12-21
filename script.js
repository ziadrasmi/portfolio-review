const siteLanguage = document.documentElement.lang === "ar" ? "ar" : "en";
const arabicPage = siteLanguage === "ar";
async function postPortfolioForm(action, data) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    return await fetch(action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeout);
  }
}

const portrait = document.querySelector(".portrait-frame");

function revealColor(event) {
  const bounds = portrait.getBoundingClientRect();

  portrait.style.setProperty("--x", `${event.clientX - bounds.left}px`);
  portrait.style.setProperty("--y", `${event.clientY - bounds.top}px`);
  portrait.classList.add("revealing");
}

function hideColor() {
  portrait.classList.remove("revealing");
}

portrait.addEventListener("pointermove", revealColor);
portrait.addEventListener("pointerdown", revealColor);
portrait.addEventListener("pointerleave", hideColor);
portrait.addEventListener("pointercancel", hideColor);
portrait.addEventListener("pointerup", (event) => {
  if (event.pointerType === "touch") hideColor();
});

const copy = document.querySelector(".tool-list").cloneNode(true);
copy.setAttribute("aria-hidden", "true");
document.querySelector(".tool-track").append(copy);
(() => {
  const chat = document.querySelector(".portfolio-chat");
  const panel = chat.querySelector(".chat-panel");
  const launcher = chat.querySelector(".chat-launch");
  const log = chat.querySelector(".chat-log");
  const form = chat.querySelector(".chat-form");
  const input = form.querySelector("input");

  const pricing = ["View pricing", "#pricing"];
  const work = ["Explore projects", "#projects"];
  const contact = ["Send a project inquiry", "#contact"];
  const linkedin = ["Message Ziad on LinkedIn",
    "https://www.linkedin.com/in/ziad-rasmi-63a602218"];

  function readText(element, selector) {
    const target = element.querySelector(selector);
    return (target.dataset.en || target.textContent).trim().replace(/\s+/g, " ");
  }

  const plans = Array.from(document.querySelectorAll("#pricing .plan-card"), card => ({
    name: readText(card, "h3"),
    price: readText(card, ".plan-price"),
    priceElement: card.querySelector(".plan-price"),
    summary: readText(card, ".plan-summary"),
    features: Array.from(card.querySelectorAll(".plan-features li"),
      item => (item.dataset.en || item.textContent).trim())
  }));

  const projects = Array.from(document.querySelectorAll("#projects .project-card"), card => ({
    name: readText(card, "h3"),
    summary: readText(card, ".project-content p"),
    url: card.querySelector(".project-link").getAttribute("href")
  }));

  const languageButton = chat.querySelector(".chat-language");
const closeButton = chat.querySelector(".chat-close");
const sendButton = form.querySelector('button[type="submit"]');
const description = form.querySelector(".ticket-description");
const counter = form.querySelector("#ticket-count");
const startButton = chat.querySelector(".ticket-start");
const cancelButton = chat.querySelector(".ticket-cancel");
const newChatButton = chat.querySelector(".chat-new");

const promptsBar = chat.querySelector(".chat-prompts");
const resetBox = chat.querySelector(".chat-reset");
const resetTitle = resetBox.querySelector("p");
const resetYes = resetBox.querySelector(".reset-yes");
const resetNo = resetBox.querySelector(".reset-no");

function showResetConfirmation(show) {
  resetBox.hidden = !show;
  promptsBar.classList.toggle("is-confirming", show);
  form.inert = show;
  if (show) resetNo.focus();
}

newChatButton.addEventListener("click", () => {
  if (!busy) showResetConfirmation(true);
});

resetNo.addEventListener("click", () => {
  showResetConfirmation(false);
  focusComposer();
});

resetYes.addEventListener("click", () => {
  if (busy) return;

  showResetConfirmation(false);
  lastPlans = [];
  awaitingProjectDetails = false;
  pendingReply = null;
  ticket = {};
  messages.length = 0;
  log.replaceChildren();

  say(...greeting);
  setStep("chat");
});

const shortcuts = [...chat.querySelectorAll("[data-question]")];
const shortcutCopy = {
  "Compare packages": ["Packages", "الباقات", "قارن الباقات"],
  "Show me projects": ["Projects", "المشاريع", "وريني المشاريع"],
  "Help me choose a package": [
    "Help me choose", "ساعدني أختار", "ساعدني أختار باقة"
  ],
  "Start a project": [
    "Start a project", "ابدأ مشروع", "عايز أبدأ مشروع"
  ]
};
const contactForm = document.querySelector("#project-inquiry");

let language = siteLanguage;
let step = "chat";
let busy = false;
let ticket = {};
let lastPlans = [];
let awaitingProjectDetails = false;
const chatStorageKey = "ziad-portfolio.chat.v1";
let pendingReply = null;
// USD prices and English features come from the pricing cards.

const localPlans = {

  Starter: {
    name: "ستارتر",
    match: /\bstarter\b|ستارتر|ستارترز/,
    egp: 9000,
    pages: 1,
    preview: 3,
    revisions: 1,
    support: 7,

    details: "صفحة هبوط واحدة من ٥ أقسام، وتصميم جرافيك مخصص واحد، وجولة تعديلات واحدة، ونسخة أولى خلال ٣ أيام عمل، ودعم أخطاء التنفيذ لمدة ٧ أيام."
  },

  Pro: {
    name: "برو",
    match: /\bpro\b|(?:^|\s)(?:و?ال|و)?برو(?=\s|$)/,
    egp: 20000,
    pages: 5,
    preview: 7,
    revisions: 2,
    support: 14,

    details: "حتى ٥ صفحات و٦ أقسام في الرئيسية، و٣ تصميمات جرافيك مخصصة، وجولتين تعديلات، وفورم تواصل بالإيميل، ونسخة أولى خلال ٧ أيام عمل، ودعم أخطاء التنفيذ لمدة ١٤ يوم."
  },

  Premium: {
    name: "بريميوم",
    match: /\bpremium\b|بريميوم|بريميم/,
    egp: 36000,
    pages: 10,
    preview: 14,
    revisions: 3,
    support: 30,

    details: "حتى ١٠ صفحات باستخدام ٥ تصميمات صفحات مختلفة بحد أقصى، و٧ أقسام في الرئيسية، و٥ تصميمات جرافيك مخصصة، و٣ جولات تعديلات، ومعرض تفاعلي وفورم طلب عرض سعر، ونسخة أولى خلال ١٤ يوم عمل، ودعم أخطاء التنفيذ لمدة ٣٠ يوم."
  }

};


// Read selected currency from the URL

const pricingParams = new URLSearchParams(
  window.location.search
);

const requestedCurrency = pricingParams.get("currency");
let selectedCurrency = ["EGP", "USD"].includes(requestedCurrency)
  ? requestedCurrency
  : (arabicPage ? "EGP" : "USD");


// Pricing and inquiry form elements

const currencyButtons = document.querySelectorAll(
  ".currency-switch button"
);

const budgetLabel = document.querySelector("#budget-label");

const budgetInput = contactForm.elements.namedItem(
  "budget_amount"
);

const currencyField = contactForm.elements.namedItem(
  "currency"
);

const packageSelect = contactForm.elements.namedItem(
  "package"
);

const pricingDetailsLink = document.querySelector(
  "#pricing-details-link"
);


// Format a package price

function formatPlanPrice(plan, currency, arabic = false) {

  if (currency === "USD") {
    return plan.price;
  }

  const amount = localPlans[plan.name].egp;

  return arabic
    ? `${amount.toLocaleString("ar-EG")} جنيه مصري`
    : `${amount.toLocaleString("en-US")} EGP`;

}


// Update pricing and contact form currency

function updatePricingCurrency(currency) {

  if (currency !== "USD" && currency !== "EGP") {
    return;
  }

  if (currency !== selectedCurrency) {
    budgetInput.value = "";
  }

  selectedCurrency = currency;


  // Update package cards and form options

  plans.forEach((plan) => {

    const price = formatPlanPrice(plan, currency);

    plan.priceElement.textContent = price;
    plan.priceElement.dataset.currency = currency;

    const option = packageSelect.querySelector(
      `option[value="${plan.name}"]`
    );

    const packageName = arabicPage ? localPlans[plan.name].name : plan.name;
    option.textContent = `${packageName} — ${price}`;

  });


  // Update currency buttons

  currencyButtons.forEach((button) => {

    button.setAttribute(
      "aria-pressed",
      String(button.dataset.currency === currency)
    );

  });


  // Update contact form

  budgetLabel.textContent =
    arabicPage
      ? `الميزانية التقديرية (${currency === "EGP" ? "جنيه مصري" : "دولار أمريكي"}، اختياري)`
      : `Estimated budget (${currency}, optional)`;

  currencyField.value = currency;

  currencyField.defaultValue = currency;

  budgetInput.placeholder = `${arabicPage ? "مثال:" : "e.g."} ${currency === "EGP" ? "20000" : "450"}`;


  // Update pricing note

  document.querySelector("#pricing-currency-note").textContent =
    arabicPage
      ? (currency === "EGP" ? "أسعار محلية ثابتة لمصر · سعر المشروع يُسدّد على مراحل" : "التسعير الدولي · سعر المشروع يُسدّد على مراحل")
      : (currency === "EGP" ? "Fixed local pricing for Egypt · Project fee paid in stages" : "International pricing · Project fee paid in stages");


  // Preserve currency when visiting the pricing page

  pricingDetailsLink.href =
    `${arabicPage ? "pricing-ar.html" : "pricing.html"}?currency=${currency}`;


  // Preserve currency when refreshing the portfolio

  const url = new URL(window.location.href);

  url.searchParams.set("currency", currency);

  try {

    history.replaceState(null, "", url);

  } catch {

    // Currency switching remains available on local files.

  }

}


// Currency switch events

currencyButtons.forEach((button) => {
  button.addEventListener("click", () => {

    const nextCurrency = button.dataset.currency;

    if (nextCurrency === selectedCurrency) return;

    updatePricingCurrency(nextCurrency);

    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) return;

    plans.forEach(({ priceElement }) => {
      priceElement.animate(
        [
          { opacity: 0.4, transform: "translateY(4px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        {
          duration: 240,
          easing: "ease-out"
        }
      );
    });

  });
});


// Initialize currency

updatePricingCurrency(selectedCurrency);


// Automatically select a package chosen on pricing.html

const requestedPackage = pricingParams.get("package");

if (plans.some(plan => plan.name === requestedPackage)) {

  packageSelect.value = requestedPackage;

}

const localProjects = {
  FileWizard: {
    name: "FileWizard",
    match: /file ?wizard|فايل ويزارد|python|بايثون/,
    details: "أداة بايثون لتنظيم الملفات مع إمكانية معاينة أماكنها قبل نقلها."
  },
  Lamaa: {
  name: "لَمعة",
  match: /\b(?:lamaa|lama)\b|لمع[هة]/,
  details: "صفحة هبوط عربية لخدمة تلميع السيارات، فيها معرض صور وتجربة تفاعلية لتجهيز رسالة استفسار حسب فئة العربية."
  },
  Northline: {
    name: "نورث لاين",
    match: /northline|نورث\s*لاين/,
    details: "تصميم تجريبي لموقع عناية بالسيارات. الزائر يقدر يستكشف الخدمات، ويتفرج على صور الشغل، ويلاقي إجابات للأسئلة الشائعة."
  },
  Briefly: {
    name: "بريفلي",
    match: /briefly|بريفلي|بريفلى/,
    details: "صفحة هبوط تجريبية لمنصة بتنظّم شغل التصميم. فيها معاينة للمنتج ومقارنة تفاعلية بين الاشتراك الشهري والسنوي."
  }
};

const destinations = {
  terms: ["Project terms and refunds", "شروط العمل والاسترداد", arabicPage ? "terms-ar.html" : "terms.html"],
  privacy: ["Privacy policy", "سياسة الخصوصية", arabicPage ? "privacy-ar.html" : "privacy.html"],
  pricing: ["View packages", "شوف الباقات", "#pricing"],
  work: ["Explore projects", "شوف المشاريع", "#projects"],
  about: ["Meet Ziad", "اعرف أكتر عن زياد", "#about"],
  contact: ["Contact Ziad", "تواصل مع زياد", "#contact"],
  linkedin: ["Message Ziad on LinkedIn", "راسل زياد على لينكدإن", linkedin[1]]
};

const greeting = [
  "Hi! I’m Ziad’s automated assistant. Ask about projects or pricing. This browser saves chat and drafts. Choose New chat to clear them.",
  "أهلًا بيك! أنا مساعد زياد الآلي. اسألني عن المشاريع أو الأسعار. المتصفح بيحفظ المحادثة والمسودات. اختار محادثة جديدة عشان تمسحهم."
];

const messages = [];
const pick = (en, ar) => language === "ar" ? ar : en;
const words = text => text.trim() ? text.trim().split(/\s+/).length : 0;

function normalize(text) {
  return text.toLowerCase()
    .replace(/[\u064B-\u065F\u0670ـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}$]+/gu, " ")
    .trim();
}

function scrollToLatest() {
  log.scrollTop = log.scrollHeight;
}

let translationId = 0;

function renderMessage(record) {
  const { node, en, ar, link, lang } = record;
  const arabic = lang === "ar";

  node.lang = lang;
  node.dir = arabic ? "rtl" : "ltr";
  node.textContent = arabic ? ar : en;

  if (link) {
    const anchor = document.createElement("a");
    anchor.textContent = arabic ? link[1] : link[0];
    anchor.href = link[2];
    if (link[2].startsWith("#")) {
      anchor.addEventListener("click", () => {
        setOpen(false);
        const target = document.querySelector(link[2]);
        if (target) {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }
      });
    }
    node.append(anchor);
  }
    const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "chat-translate";
  toggle.setAttribute("aria-expanded", "false");

  const translation = document.createElement("span");
  translation.className = "chat-translation";
  translation.id = "chat-translation-" + (++translationId);
  translation.lang = arabic ? "en" : "ar";
  translation.dir = arabic ? "ltr" : "rtl";
  translation.textContent = arabic ? en : ar;
  translation.hidden = true;

  const showLabel = arabic ? "عرض الترجمة الإنجليزية" : "Show Arabic translation";
  const hideLabel = arabic ? "إخفاء الترجمة" : "Hide translation";

  toggle.textContent = showLabel;
  toggle.setAttribute("aria-controls", translation.id);

  toggle.addEventListener("click", () => {
    translation.hidden = !translation.hidden;
    toggle.setAttribute("aria-expanded", String(!translation.hidden));
    toggle.textContent = translation.hidden ? showLabel : hideLabel;
  });

  node.append(toggle, translation);
}

function say(en, ar, link, lang = language) {
  const node = document.createElement("p");
  node.className = "chat-message";
  const record = { node, en, ar, link, lang };
  messages.push(record);
  renderMessage(record);
  log.append(node);
  scrollToLatest();
}

function showVisitor(text) {
  const node = document.createElement("p");
  node.className = "chat-message from-visitor";
  node.dir = "auto";
  node.textContent = text;
  log.append(node);
  scrollToLatest();
}

function updateCounter() {
  const count = words(description.value);
  counter.textContent = pick(`${count} / 120 words`, `${count} / 120 كلمة`);
  description.setCustomValidity(count > 120
    ? pick("Please use 120 words or fewer.", "اكتب وصف المشكلة في ١٢٠ كلمة أو أقل.")
    : "");
}

function refreshUI() {
  resetTitle.textContent = pick(
  "Start a new chat? Your conversation and draft will be cleared.",
  "تبدأ محادثة جديدة؟ الكلام الحالي وأي مسودة هيتمسحوا."
  );
  resetYes.textContent = pick("Start new chat", "ابدأ محادثة جديدة");
  resetNo.textContent = pick("Cancel", "إلغاء");
  languageButton.disabled = busy;
  newChatButton.textContent = pick("New chat", "محادثة جديدة");
  newChatButton.disabled = busy;
  const ar = language === "ar";
  panel.lang = language;
  panel.dir = ar ? "rtl" : "ltr";
  languageButton.textContent = ar ? "English" : "العربية";
  languageButton.lang = ar ? "en" : "ar";
  chat.querySelector("#chat-title").textContent = pick("Ziad’s assistant", "مساعد زياد");
  chat.querySelector(".chat-header p").textContent =
    pick("Packages, projects & inquiries", "الباقات والمشاريع والاستفسارات");
  closeButton.setAttribute("aria-label", pick("Close chat", "إغلاق المحادثة"));
  log.setAttribute("aria-label", pick("Conversation", "المحادثة"));

  for (const button of shortcuts) {
  const [en, ar] = shortcutCopy[button.dataset.question];

  button.textContent = pick(en, ar);
  button.hidden = step !== "chat";
  button.disabled = busy;
  }

  const writing = step === "description";
  startButton.textContent = pick("Support ticket", "تذكرة دعم");
  cancelButton.textContent = pick("Cancel", "إلغاء");
  startButton.hidden = step !== "chat";
  cancelButton.hidden = step === "chat";
  startButton.disabled = cancelButton.disabled = busy;

  input.hidden = input.disabled = writing;
  description.hidden = description.disabled = !writing;
  description.required = writing;
  input.readOnly = description.readOnly = busy;
  input.type = step === "email" ? "email" : "text";
  input.maxLength = step === "subject" ? 120 : 400;
  input.dir = step === "email" ? "ltr" : "auto";
  description.dir = "auto";

  const prompts = {
    chat: pick("Ask a question…", "اكتب سؤالك…"),
    email: pick("Your email address", "إيميلك للرد"),
    subject: pick("Short issue title", "عنوان مختصر للمشكلة")
  };
  input.placeholder = prompts[step] || "";
  input.setAttribute("aria-label", input.placeholder);
  description.placeholder = pick("Describe the issue…", "اشرح المشكلة وإيه اللي كنت متوقعه يحصل…");
  description.setAttribute("aria-label", pick("Issue description", "وصف المشكلة"));
  counter.hidden = !writing;
  updateCounter();

  sendButton.disabled = busy;
  sendButton.textContent = writing
    ? (busy ? pick("Sending…", "جاري الإرسال…") : pick("Send ticket", "إرسال التذكرة"))
    : pick("Send", "إرسال");
  saveChat();
}

function setLanguage(next) {
  if (next === language) return;
  language = next;
  refreshUI();
}

function focusComposer() {
  if (!panel.hidden) (step === "description" ? description : input).focus();
}

function setStep(next) {
  step = next;
  input.value = "";
  description.value = "";
  refreshUI();
  focusComposer();
}

const protectedAreas = document.querySelectorAll(
  "#pricing .plan-card, #project-inquiry, .client-note, .hero-contact, " +
  "#projects .project-link, #projects .case-study summary, " +
  "#projects .project-availability, #projects .project-preview-toggle"
);

let lastChatTrigger = launcher;

function updateChatLauncher() {
  const buttonRect = launcher.getBoundingClientRect();

  const overlapping =
    window.innerWidth <= 800 &&
    panel.hidden &&
    [...protectedAreas].some((area) => {
      const rect = area.getBoundingClientRect();

      return (
        buttonRect.left < rect.right &&
        buttonRect.right > rect.left &&
        buttonRect.top < rect.bottom &&
        buttonRect.bottom > rect.top
      );
    });

  chat.classList.toggle("is-overlapping", overlapping);
}

function setOpen(open, trigger = launcher) {
  if (open && panel.hidden) {
    window.trackPortfolioEvent?.("open_chat", {
      chatLanguage: language
    });
  }
  if (open) lastChatTrigger = trigger;
  else showResetConfirmation(false);

  panel.hidden = !open;
  launcher.setAttribute("aria-expanded", String(open));

  if (open) focusComposer();
  else lastChatTrigger.focus({ preventScroll: true });

  updateChatLauncher();
}

document.querySelectorAll(".inline-chat-trigger").forEach((button) => {
  button.addEventListener("click", () => setOpen(true, button));
});

window.addEventListener("scroll", updateChatLauncher, { passive: true });
window.addEventListener("resize", updateChatLauncher);

// Project preview switches and case studies can move their buttons.
new ResizeObserver(updateChatLauncher).observe(document.querySelector("#projects"));

updateChatLauncher();

function planReply(selected, currency) {

  const en = [];
  const ar = [];

  for (const plan of selected) {

    const info = localPlans[plan.name];

    const enPrice = formatPlanPrice(plan, currency);

    const arPrice = formatPlanPrice(plan, currency, true);

    en.push(
      `${plan.name} — ${enPrice}\n${plan.features.join(" · ")}`
    );

    ar.push(
      `${info.name} — ${arPrice}\n${info.details}`
    );

  }

  en.push(
    "All packages include custom responsive design, basic SEO, speed optimization, WhatsApp, first-year domain registration up to $20 or 1,000 EGP, SSL, deployment and source code."
  );

  ar.push(
    "كل الباقات فيها تصميم متجاوب ومخصص، وتحسين سرعة وSEO أساسي، وواتساب، ودومين لأول سنة لحد ٢٠ دولار أو ١٠٠٠ جنيه، وSSL ونشر وتسليم الكود."
  );

  return [
    en.join("\n\n"),
    ar.join("\n\n"),
    destinations.pricing
  ];

}


function answer(text) {

  const q = normalize(text);

  const named = plans.filter(
    plan => localPlans[plan.name]?.match.test(q)
  );

  if (named.length) {
    lastPlans = named;
  }

  const egp =
    /مصري|جنيه|بالجنية|\begp\b|egyptian pounds?/.test(q);

  const usd =
    /دولار|\busd\b|dollars?|\$/.test(q);


  // Resolve policy questions before package or project keywords.
  if (/استرج|استرد|ارجع فلوس|ارجع المقدم|ارجع العربون|رد المبلغ|الغاء|الغي|معجبنيش|عجبنيش|مش عاجب|refund|cancel|money back|dont like|unhappy/.test(q)) {
    return [
      "Under the proposed terms, you get a full refund if you cancel before work starts and no approved purchases have been made. After work starts, agreed completed items and approved non-refundable costs count. Fixes for missed requirements are free. Check your written agreement.",
      "حسب الشروط المقترحة، لو ألغيت قبل بدء الشغل وأي مشتريات معتمدة، تسترد المقدم كامل. بعد البدء بنحسب الشغل المنجز المطابق للاتفاق والمصاريف المعتمدة غير القابلة للرد. تصحيح المخالفات مجاني. راجع اتفاقك المكتوب.",
      destinations.terms
    ];
  }
  if (/خصوصي|privacy|بياناتي|my data/.test(q)) {
    return [
      "Chat and drafts are saved locally in this browser. Submitted inquiries and tickets go through Formspree. Use New chat to clear local conversation data.",
      "المحادثة والمسودات بتتحفظ في المتصفح. الاستفسارات والتذاكر اللي بتبعتها بتمر عبر Formspree. اختار محادثة جديدة عشان تمسح السجل المحلي.",
      destinations.privacy
    ];
  }

  if (/tech stack|programming languages|skills|تقنيات|مهارات|لغات البرمجة/.test(q)) {
    return [
      "Ziad builds with Python, JavaScript, HTML and CSS. He also works with SQL Server, JSON and XML, and is studying data structures and algorithms.",
      "زياد بيستخدم بايثون وJavaScript وHTML وCSS، وعنده خلفية في SQL Server وJSON وXML. بيدرس حاليًا هياكل البيانات والخوارزميات.",
      destinations.about
    ];
  }

  // Greetings and social messages

  const social = q.replace(
    /^(?:(?:okay|ok|alright|great|cool|تمام|اوكي|اوك|طيب|حلو|ماشي)\s+)+/,
    ""
  );

  if (
    /^(?:thanks?(?: you)?|thank you|thx|ty|شكرا|شكر|متشكر|تسلم|ميرسي|سانك ?يو|ثانك ?يو)(?: (?:so much|very much|a lot|جدا|ليك|يا زياد|يا جميل|يا باشا))*$/.test(social)
  ) {
    return [
      "You’re very welcome 😊",
      "العفو، تحت أمرك 😊"
    ];
  }

  if (/^(hi|hello|hey|اهلا|اهلين|هاي|مرحبا|السلام عليكم)$/.test(q)) {

    return [
      "Hi! What can I help you with today?",
      "أهلًا بيك! أقدر أساعدك في إيه النهارده؟ 😊"
    ];

  }

  if (/^(ok|okay|great|perfect|تمام|ماشي|حلو|اوكي)$/.test(q)) {

    return [
      "Sounds good 😊",
      "تمام 😊"
    ];

  }


  // Start a project

  if (/start a project|ابدا مشروع|عايز ابدا مشروع|talk to (a )?human/.test(q)) {

    awaitingProjectDetails = false;

    return [
      "Tell Ziad about your business and website idea using the contact form.",
      "احكي لزياد عن نشاطك وفكرة الموقع من خلال فورم التواصل.",
      destinations.contact
    ];

  }


  // Website languages

  if (/bilingual|second language|additional language|باللغتين|لغتين|لغة تانيه|لغه تانيه|لغة ثانية/.test(q)) {

    return [
      "Every package includes one language. An extra language with supplied translated content costs an additional 40% of the package price.",
      "كل باقة فيها لغة واحدة. لو عايز لغة إضافية والمحتوى المترجم جاهز، تكلفتها زيادة ٤٠٪ من سعر الباقة.",
      destinations.pricing
    ];

  }

  if (/\barabic\b|rtl|موقع عربي|مواقع عربيه|بالعربي/.test(q)) {

    return [
      "Ziad can build your website in Arabic or English.",
      "زياد يقدر ينفذ موقعك بالعربي أو الإنجليزي.",
      destinations.contact
    ];

  }


  // Help visitors choose a package

  if (/help me choose|ساعدني اختار|مش عارف اختار/.test(q)) {

    awaitingProjectDetails = true;

    return [
      "What type of business do you run? Tell me what you want visitors to do on your website.",
      "نشاطك التجاري عبارة عن إيه؟ وعايز الزوار يعملوا إيه لما يدخلوا موقعك؟"
    ];

  }


  // Detect the requested page count

  const pageMatch = q.match(
    /(?:^|\s)([0-9٠-٩۰-۹]+)\s*(?:صفحات|صفحه|صفحة|pages?)/
  );

  let recommended;

  if (pageMatch) {

    const digits = pageMatch[1]
      .replace(
        /[٠-٩]/g,
        digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit)
      )
      .replace(
        /[۰-۹]/g,
        digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit)
      );

    const count = Number(digits);

    if (count > localPlans.Premium.pages) {

      return [
        "For more than 10 pages, please send Ziad your requirements for a custom quote.",
        "لو محتاج أكتر من ١٠ صفحات، ابعت لزياد متطلباتك عشان يجهز لك عرض سعر مخصص.",
        destinations.contact
      ];

    }

    if (count > 0) {

      recommended = plans.find(
        plan => count <= localPlans[plan.name].pages
      );

    }

  } else if (/صفحه واحده|صفحة واحدة|landing page|one page/.test(q)) {

    recommended = plans.find(
      plan => plan.name === "Starter"
    );

  }


  // Restaurant inquiries

  if (
    !named.length &&
    !recommended &&
    /مطعم|مطاعم|كافيه|restaurant|caf[eé]/.test(q)
  ) {

    awaitingProjectDetails = true;

    return [
      "Do you need a website for your menu, photos and contact details, or do you also need online ordering?",
      "محتاج موقع يعرض المنيو والصور وبيانات التواصل، ولا محتاج كمان تستقبل طلبات أونلاين؟"
    ];

  }


  // Business inquiries

  if (
    !named.length &&
    !recommended &&
    /عياد[هة]|اسنان|صالون|شرك[هة]|محل|مغسل[هة]|clinic|dentist|salon|company|agency|car detailing/.test(q)
  ) {

    awaitingProjectDetails = true;

    return [
      "Would you like to showcase your services and contact details, or do you also need features such as online booking?",
      "محتاج تعرض خدمات نشاطك والصور وبيانات التواصل، ولا محتاج كمان خصائص زي الحجز أونلاين؟"
    ];

  }

  if (
    awaitingProjectDetails &&
    !named.length &&
    /طلب|حجز|دفع|checkout|online order|booking|payment/.test(q)
  ) {

    awaitingProjectDetails = false;

    return [
      "Features such as online ordering or booking require an individual scope review.",
      "الطلبات الأونلاين والحجز محتاجين نحدد تفاصيلهم حسب المشروع. ابعت لزياد متطلباتك.",
      destinations.contact
    ];

  }

  if (
    awaitingProjectDetails &&
    !named.length &&
    !recommended &&
    /منيو|صور|واتساب|تواصل|خدمات|معرض|معلومات|menu|photos?|whatsapp|contact details|services?|gallery|information/.test(q)
  ) {

    awaitingProjectDetails = false;

    lastPlans = plans.filter(
      plan => ["Starter", "Pro"].includes(plan.name)
    );

    return [
      "Starter is suitable for a focused landing page. Pro includes up to 5 pages for your business.",
      "ممكن تبدأ بستارتر لو محتاج صفحة واحدة، أو برو لو محتاج موقع حتى ٥ صفحات.",
      destinations.pricing
    ];

  }


  // Domain and hosting

  if (/دومين|نطاق|domain|تجديد|استضاف|renewal|hosting/.test(q)) {

    return [
      "A standard .com or .net domain is included for the first year, up to $20 or 1,000 EGP. Renewal and paid hosting are agreed separately.",
      "دومين .com أو .net عادي مشمول لأول سنة لحد ٢٠ دولار أو ١٠٠٠ جنيه. التجديد والاستضافة المدفوعة بنتفق عليهم بشكل منفصل.",
      destinations.pricing
    ];

  }


  // Revisions

  if (/تعديلات|مراجعات|revisions?/.test(q)) {

    const scoped = named.length ? named : plans;

    return [
      scoped.map(plan =>
        `${plan.name}: ${localPlans[plan.name].revisions} revision round(s).`
      ).join("\n") +
      "\nOne round is a consolidated set of feedback.",

      scoped.map(plan =>
        `${localPlans[plan.name].name}: ${localPlans[plan.name].revisions.toLocaleString("ar-EG")} جولات تعديلات.`
      ).join("\n") +
      "\nالجولة هي مجموعة ملاحظات بيتبعتوا مرة واحدة.",

      destinations.pricing
    ];

  }


  // Post-launch support and maintenance

  if (/صيانه|دعم بعد|maintenance|support after|post launch|bug support/.test(q)) {

    return [
      "Post-launch bug support: Starter 7 days, Pro 14 days, Premium 30 days. Monthly maintenance up to 2 hours is $50 / 2,250 EGP.",
      "دعم أخطاء التنفيذ بعد النشر: ستارتر ٧ أيام، برو ١٤ يوم، بريميوم ٣٠ يوم. الصيانة الشهرية لحد ساعتين بسعر ٥٠ دولار أو ٢٢٥٠ جنيه.",
      destinations.pricing
    ];

  }


  // Expedited delivery

  if (/fast delivery|rush|expedited|تسليم سريع|مستعجل/.test(q)) {

    return [
      "Expedited first previews: Starter 2 working days (+$75 / 3,500 EGP), Pro 5 (+$150 / 7,000 EGP), Premium 9 (+$250 / 11,000 EGP). Subject to availability.",
      "النسخة الأولى المستعجلة: ستارتر يومين (+٣٥٠٠ جنيه)، برو ٥ أيام (+٧٠٠٠ جنيه)، بريميوم ٩ أيام (+١١٠٠٠ جنيه). حسب التفرغ.",
      destinations.pricing
    ];

  }


  // Standard delivery

  if (/تسليم|هتخلص|قد ايه وقت|موعد|deadline|timeline|delivery|how long|when can|available/.test(q)) {

    const scoped = named.length ? named : plans;

    const en = scoped.map(plan =>
      `${plan.name}: ${localPlans[plan.name].preview} working days to first preview.`
    ).join("\n");

    const ar = scoped.map(plan =>
      `${localPlans[plan.name].name}: ${localPlans[plan.name].preview.toLocaleString("ar-EG")} أيام عمل للنسخة الأولى.`
    ).join("\n");

    return [
      en + "\nFinal launch depends on feedback and the agreed scope.",
      ar + "\nميعاد النشر النهائي حسب المراجعات والاتفاق.",
      destinations.pricing
    ];

  }


  // 3D services

  if (/3d|٣d|360|٣٦٠|ثلاثي الابعاد/.test(q)) {

    return [
      "360° product viewer: $75 / 3,500 EGP. Ready-made 3D model integration: $150 / 7,000 EGP. Custom 3D modeling requires a quote.",
      "عرض ٣٦٠ درجة: ٧٥ دولار أو ٣٥٠٠ جنيه. دمج موديل 3D جاهز: ١٥٠ دولار أو ٧٠٠٠ جنيه. تصميم موديل من الصفر له عرض سعر خاص.",
      destinations.pricing
    ];

  }


  // General add-ons

  if (/اضاف[هةات]|اضافات|add ons|addons|extra page|extra section|extra graphic/.test(q)) {

    return [
      "Add-ons include extra pages, sections, graphics, revisions, additional languages, 3D and maintenance. Open Compare All Packages for the complete price list.",
      "فيه إضافات للصفحات والأقسام والتصميمات والمراجعات ولغة تانية و3D والصيانة. افتح المقارنة الكاملة عشان تشوف كل أسعارها.",
      destinations.pricing
    ];

  }


  // Advanced functionality

  if (/متجر|حجز|تسجيل دخول|دفع اونلاين|checkout|online shop|online payment|ecommerce|booking|dashboard/.test(q)) {

    return [
      "Describe the feature you need, and Ziad can confirm its scope and price.",
      "احكي لزياد محتاج الزائر يعمل إيه بالضبط، زي الحجز أو الدفع أونلاين، عشان يحددلك التفاصيل والتكلفة.",
      destinations.contact
    ];

  }


  // Payment milestones

  if (/دفع|عربون|payment|deposit/.test(q)) {

    return [
      "Starter and Pro: 50% before work begins, 50% before launch. Premium: 40% before work, 30% after design approval, 30% before launch.",
      "ستارتر وبرو: ٥٠٪ قبل البداية و٥٠٪ قبل النشر. بريميوم: ٤٠٪ قبل البداية و٣٠٪ بعد اعتماد التصميم و٣٠٪ قبل النشر.",
      destinations.terms
    ];

  }


  // LinkedIn

  if (/لينكد|linkedin/.test(q)) {

    return [
      "You can message Ziad directly on LinkedIn.",
      "تقدر تبعت لزياد مباشرة على لينكدإن.",
      destinations.linkedin
    ];

  }


  // Email contact

  if (
    !named.length &&
    /ايميل|بريد|outlook|\bemail\b/.test(q) &&
    !/فورم|باقة|باقه|package|form/.test(q)
  ) {

    return [
      "You can send Ziad a message through the contact form.",
      "تقدر تبعت لزياد من فورم التواصل، وهو هيرد على الإيميل اللي تكتبه.",
      destinations.contact
    ];

  }


  // Portfolio projects

  const projectMatches = projects.filter(
    project => localProjects[project.name]?.match.test(q)
  );

  if (
    projectMatches.length ||
    /مشاريع|المشروعات|اعمال|شغلك|شغل زياد|بورتفوليو|projects?|portfolio|examples|your work/.test(q)
  ) {

    const list = projectMatches.length
      ? projectMatches
      : projects;

    const english = list.map(
      project => `${project.name} — ${project.summary}`
    );

    const arabic = list.map(project => {

      const data = localProjects[project.name];

      return data
        ? `${data.name} — ${data.details}`
        : project.name;

    });

    const project = list[0];

    const link = list.length === 1
      ? [`Open ${project.name}`, "افتح المشروع", project.url]
      : destinations.work;

    return [
      english.join("\n\n"),
      arabic.join("\n\n"),
      link
    ];

  }


  // Pricing questions

  const pricingQuestion =
    /باق[هةات]|باكيج|باكدج|باقات|الباكت|سعر|اسعار|تكلف|بكام|بكم|قارن|الفرق|pricing|prices?|costs?|packages?|plans?|compare|how much/.test(q);

  const asksPages =
    /(?:كام|كم|عدد)\s+(?:ال)?صفح|عدد\s+الصفحات|how many pages|number of pages|page count/.test(q);

  const asksPrice =
    egp ||
    usd ||
    /بكام|بكم|سعرها|سعره|تكلفتها|تمنها|how much|what.+(?:cost|price)|\bprice\b/.test(q);

  const asksAll =
    /كل الباقات|الباقات كلها|جميع الباقات|قارن الباقات|all (?:the )?(?:plans|packages)|compare (?:the )?(?:plans|packages)/.test(q);


  if (
    named.length ||
    pricingQuestion ||
    asksPages ||
    asksPrice ||
    recommended
  ) {

    let selected = plans;

    if (named.length) {

      selected = named;

    } else if (recommended) {

      selected = [recommended];

    } else if (
      !asksAll &&
      (asksPages || asksPrice) &&
      lastPlans.length
    ) {

      selected = lastPlans;

    }

    lastPlans = selected;
    awaitingProjectDetails = false;

    const currency = egp
      ? "EGP"
      : usd
        ? "USD"
        : selectedCurrency;


    if (currency !== selectedCurrency) {

      updatePricingCurrency(currency);

    }


    // Direct price and page-count answers

    if (asksPages || asksPrice) {

      const en = [];
      const ar = [];

      for (const plan of selected) {

        const info = localPlans[plan.name];

        const count = info.pages;

        const enParts = [];
        const arParts = [];


        if (asksPages) {

          enParts.push(
            count === 1
              ? `${plan.name} includes one landing page.`
              : `${plan.name} includes up to ${count} pages.`
          );

          arParts.push(
            count === 1
              ? `باقة ${info.name} فيها صفحة هبوط واحدة.`
              : `باقة ${info.name} فيها حتى ${count.toLocaleString("ar-EG")} صفحات.`
          );

        }


        if (asksPrice) {

          const enPrice = formatPlanPrice(plan, currency);

          const arPrice = formatPlanPrice(
            plan,
            currency,
            true
          );

          enParts.push(
            `${plan.name} costs ${enPrice}.`
          );

          arParts.push(
            `سعر باقة ${info.name} ${arPrice}.`
          );

        }

        en.push(enParts.join(" "));
        ar.push(arParts.join(" "));

      }

      return [
        en.join("\n\n"),
        ar.join("\n\n"),
        destinations.pricing
      ];

    }

    return planReply(selected, currency);

  }


  // Responsive design

  if (/موبايل|تليفون|responsive|mobile|tablet/.test(q)) {

    return [
      "Every package includes responsive design for desktop, tablet and mobile.",
      "كل الباقات بتشمل تصميم متجاوب مع الكمبيوتر والموبايل والتابلت.",
      destinations.work
    ];

  }


  // Contact

  if (/تواصل|اكلم زياد|استفسار|contact|reach|hire|quote/.test(q)) {

    return [
      "Use the contact form to send your package, budget and project description to Ziad.",
      "تقدر تبعت الباقة والميزانية ووصف المشروع من فورم التواصل، وزياد يرد عليك بالإيميل.",
      destinations.contact
    ];

  }


  // About Ziad

  if (/خبر[هة]|مين زياد|عن زياد|منين|about|experience|who is ziad|based/.test(q)) {

    return [
      "Ziad is a software engineer in Cairo. He builds business websites and Python tools, with a background in UI/UX.",
      "زياد مهندس برمجيات من القاهرة. بيبني مواقع للأعمال وأدوات ببايثون، وعنده خبرة سابقة في تصميم الواجهات وتجربة المستخدم.",
      destinations.about
    ];

  }


  // Fallback

  return [
    "I don’t have a confirmed answer to that yet. If you’d like Ziad to answer personally, choose “Support ticket”.",
    "معنديش إجابة مؤكدة للنقطة دي. لو تحب زياد يرد عليك بنفسه، اختار «فتح تذكرة دعم»."
  ];

}

function startTicket() {
  if (busy || step !== "chat") return;
  ticket = {};
  say("Drafts are saved on this device. Formspree processes submitted tickets and may handle data in the US. Don’t share secrets. What email should Ziad reply to?",
      "المسودة بتتحفظ على جهازك. تذاكر الدعم بتتبعت عبر Formspree وممكن تتعالج في أمريكا. ما تكتبش بيانات سرية. زياد يرد عليك على إيميل إيه؟",
      destinations.privacy);
  setStep("email");
}

function replyLanguage(text, current = language) {
  const q = normalize(text);

  if (/^(in arabic|arabic please|بالعربي|العربي[هة])$/.test(q)) {
  return "ar";
  }

  if (/^(in english|english please|بالانجليزي|english)$/.test(q)) {
  return "en";
  }

  const words = q.replace(/\b(starter|pro|premium|egp|usd)\b/g, " ");
  if (/\p{Script=Arabic}/u.test(words)) return "ar";
  if (/[a-z]/i.test(words)) return "en";
  return current;
}

async function ask(text, fromShortcut = false) {
  if (busy || !text.trim()) return;
  const q = normalize(text);

  if (!fromShortcut) setLanguage(replyLanguage(text));
  
  showVisitor(text);
  input.value = "";

  if (/^(ترجم|ترجم الرد|translate|translate the last reply)$/.test(q)) {
  const previous = messages.at(-1);

  if (previous) {
    const target = previous.lang === "ar" ? "en" : "ar";
    setLanguage(target);
    say(previous.en, previous.ar, previous.link, target);
  }

  saveChat();
  return;
}

if (/^(بالعربي|بالانجليزي|العربيه|العربية|english|in arabic|in english|arabic please|english please)$/.test(q)) {
  saveChat();
  return;
}

  if (/تذكر[هة]|تيكت|تيكيت|خدم[هة] العملا|الدعم الفني|\bticket\b|customer (service|support)|talk to (a |an )?(human|agent)/.test(q)) {
    startTicket();
    return;
  }

  busy = true;
  refreshUI();
  const typing = document.createElement("div");
  typing.className = "chat-message chat-typing";
  typing.setAttribute("role", "status");
  typing.setAttribute("aria-label", pick("Preparing a reply", "جاري تجهيز الرد"));
  for (let i = 0; i < 3; i++) typing.append(document.createElement("span"));
  log.append(typing);
  scrollToLatest();

  try {
    const response = answer(text);
    pendingReply = response;
    saveChat();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await new Promise(resolve => setTimeout(resolve, 360));
    }
    typing.remove();
    pendingReply = null;
    say(...response);
  } finally {
    typing.remove();
    busy = false;
    refreshUI();
    focusComposer();
  }
}

async function sendTicket(message) {
  busy = true;
  refreshUI();
  const data = new FormData();
  data.set("type", "Support ticket");
  data.set("language", language === "ar" ? "Arabic" : "English");
  data.set("email", ticket.email);
  data.set("subject", ticket.subject);
  data.set("message", message);
  data.set(
  "_gotcha",
  form.elements.namedItem("_gotcha")?.value || ""
  );
  try {
    const response = await postPortfolioForm(contactForm.action, data);

    if (!response.ok) {
      if (response.status === 429) {
        say("Please wait a moment before trying again. Your draft is still here.",
            "استنى شوية قبل ما تحاول تاني. وصف المشكلة لسه موجود.");
      } else {
        say(
          "Your ticket couldn’t be sent. You can try again or message Ziad on LinkedIn.",
          "التذكرة ما اتبعتتش. تقدر تحاول تاني أو تبعت لزياد على لينكدإن.",
         destinations.linkedin
        );
        }
      return;
    }

    showVisitor(message);
    window.trackPortfolioEvent?.("support_ticket_submitted", {
      chatLanguage: language
    });
    say(`Your ticket “${ticket.subject}” was submitted. Ziad can reply to ${ticket.email}.`,
        `تم إرسال تذكرتك «${ticket.subject}». زياد يقدر يرد عليك على ${ticket.email}.`);
    ticket = {};
    setStep("chat");
  } catch {
    say(
        "I couldn’t confirm whether your ticket was sent. Your draft is still here. You can check with Ziad on LinkedIn before sending it again.",
       "مقدرتش أتأكد إن التذكرة وصلت. المسودة لسه موجودة، وتقدر تسأل زياد على لينكدإن قبل ما تبعتها تاني.",
         destinations.linkedin
        );
  } finally {
    busy = false;
    refreshUI();
    focusComposer();
  }
}

launcher.addEventListener("click", () => setOpen(panel.hidden));
closeButton.addEventListener("click", () => setOpen(false));
languageButton.addEventListener("click", () => {
  setLanguage(language === "en" ? "ar" : "en");
});

shortcuts.forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.dataset.question;
    const [, , arabicQuestion] = shortcutCopy[question];

    ask(pick(question, arabicQuestion), true);
  });
});

startButton.addEventListener("click", () => {
  awaitingProjectDetails = false;
  startTicket();
});
cancelButton.addEventListener("click", () => {
  if (busy) return;
  ticket = {};
  say("Ticket cancelled. You can keep chatting here.", "اتلغت التذكرة. تقدر تكمّل أسئلتك هنا.");
  setStep("chat");
});

description.addEventListener("input", updateCounter);

form.addEventListener("submit", event => {
  event.preventDefault();
  if (busy) return;
  const field = step === "description" ? description : input;
  const text = field.value.trim();

  if (!text) {
    field.value = "";
    field.reportValidity();
    return;
  }

  if (step === "subject" || step === "description") {
    setLanguage(replyLanguage(text));
  }

  if (step === "chat") {
    ask(text);
  } else if (step === "email") {
    ticket.email = text;
    showVisitor(text);
    say("Thanks. What’s a short title for the issue?", "تمام. ممكن تكتب عنوان مختصر للمشكلة؟");
    setStep("subject");
  } else if (step === "subject") {
    ticket.subject = text;
    showVisitor(text);
    say("Describe the issue in up to 120 words, then choose “Send ticket”.",
        "اشرح المشكلة في حدود ١٢٠ كلمة، ولما تخلص دوس «إرسال التذكرة».");
    setStep("description");
  } else {
    sendTicket(text);
  }
});

chat.addEventListener("keydown", event => {
  if (event.key !== "Escape" || panel.hidden) return;

  if (!resetBox.hidden) {
    showResetConfirmation(false);
    focusComposer();
  } else {
    setOpen(false);
  }
});

function saveChat() {
  // Keep the original English and Arabic replies, in conversation order.
  const botByNode = new Map(messages.map(record => [record.node, record]));
  const history = [];

  for (const node of log.children) {
    if (node.classList.contains("from-visitor")) {
      history.push({ role: "visitor", text: node.textContent });
      continue;
    }

    const reply = botByNode.get(node);
    if (reply) {
      history.push({
      role: "assistant",
      en: reply.en,
      ar: reply.ar,
      link: reply.link,
      lang: reply.lang
    });
    }
  }

  // The answer is already known while the typing animation is playing.
  if (pendingReply) {
    const [en, ar, link] = pendingReply;
    history.push({ role: "assistant", en, ar, link, lang: language });
  }

  const snapshot = {
    pricingVersion: 2,
    siteLanguage,
    language,
    planNames: lastPlans.map(plan => plan.name),
    history: history.slice(-100),
    step,
    ticket,
    draft: step === "description" ? description.value : input.value,
    sendingTicket: step === "description" && busy
  };

  try {
    localStorage.setItem(chatStorageKey, JSON.stringify(snapshot));
  } catch {
    // The chat still works when browser storage is unavailable.
  }
}

function restoreChat() {
  let saved;

  try {
    saved = JSON.parse(localStorage.getItem(chatStorageKey) || "null");
  } catch {
    return false;
  }

  if (!saved || !Array.isArray(saved.history) || !saved.history.length) {
    return false;
  }

  language = saved.siteLanguage === siteLanguage
    ? (saved.language === "ar" ? "ar" : "en")
    : siteLanguage;

  // Use today's plan objects, so follow-ups use the current prices.
  const names = Array.isArray(saved.planNames) ? saved.planNames : [];
  lastPlans = plans.filter(plan => names.includes(plan.name));

  // Reuse links from the current portfolio.
  const policyLinks = new Map([
    ["terms.html", destinations.terms], ["terms-ar.html", destinations.terms],
    ["privacy.html", destinations.privacy], ["privacy-ar.html", destinations.privacy]
  ]);
  const validLinks = new Set([
    ...Object.values(destinations).map(link => link[2]),
    ...projects.map(project => project.url)
  ]);

  for (const item of saved.history) {
    if (!item) continue;
    if (
      item.role === "assistant" &&
      (item.link?.[2]?.startsWith("mailto:") || item.en?.startsWith("Ziad’s email is "))
    ) {
    const lang = ["ar", "en"].includes(item.lang) ? item.lang : language;

    say(
    "You can reach Ziad through the contact form.",
    "تقدر تراسل زياد من خلال فورم التواصل.",
    destinations.contact,
    lang
    );
   continue;
  }

    if (item.role === "visitor" && typeof item.text === "string") {
      showVisitor(item.text);
    } else if (
      item.role === "assistant" &&
      typeof item.en === "string" &&
      typeof item.ar === "string"
    ) {
      const href = Array.isArray(item.link) ? item.link[2] : null;
      const link = policyLinks.get(href) || (validLinks.has(href) ? item.link : undefined);

      const savedLang = ["ar", "en"].includes(item.lang) ? item.lang : language;
      say(item.en, item.ar, link, savedLang);
    }
  }

  ticket = {
    email: typeof saved.ticket?.email === "string" ? saved.ticket.email : "",
    subject: typeof saved.ticket?.subject === "string" ? saved.ticket.subject : ""
  };

  step = ["email", "subject", "description"].includes(saved.step)
    ? saved.step
    : "chat";

  const field = step === "description" ? description : input;
  field.value = typeof saved.draft === "string" ? saved.draft : "";

  if (saved.sendingTicket) {
    say(
      "The page reloaded while your ticket was being sent. I can’t confirm its status. Your draft is here, and you can contact Ziad before sending it again.",
      "الصفحة اتحدّثت أثناء إرسال التذكرة، ومقدرتش أتأكد من حالتها. المسودة موجودة، وتقدر تتواصل مع زياد قبل ما تبعتها تاني.",
      destinations.linkedin
    );
  }
  if (
  saved.pricingVersion !== 2 &&
  saved.history.some(
    item => item?.role === "assistant" &&
    item.link?.[2] === "#pricing"
  )
) {

  say(
    "Our website packages and prices have been updated. Please check the current pricing section for the latest details.",
    "أسعار وتفاصيل باقات المواقع اتحدّثت. تقدر تشوف الأسعار الحالية من قسم الباقات.",
    destinations.pricing
  );

}
  return log.children.length > 0;
  }

  log.replaceChildren();

  if (!restoreChat()) {
  say(...greeting);
  }

  refreshUI();

  // Also keep unfinished questions and ticket descriptions across a refresh.
  form.addEventListener("input", saveChat);

})();

(() => {
  const header = document.querySelector("#site-header");
  const toggle = header.querySelector(".nav-toggle");
  const mobile = window.matchMedia("(max-width: 700px)");

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", String(!isOpen()));
  });

  header.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("pointerdown", (event) => {
    if (!header.contains(event.target)) closeMenu();
  });

  header.addEventListener("focusout", (event) => {
    if (!header.contains(event.relatedTarget)) closeMenu();
  });

  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      closeMenu();
      toggle.focus();
    }
  });

  mobile.addEventListener("change", closeMenu);
  header.classList.add("nav-ready");
})();
(() => {
  const header = document.querySelector(".topbar");
  const links = [...header.querySelectorAll(".main-nav a[href^='#']")];
  const sections = [...document.querySelectorAll("main > section[id]")];

  let navOffset = 0;
  let activeLink;
  let framePending = false;

  function updateActiveLink() {
    framePending = false;

    const readingLine = navOffset + 1;

    const section = sections.find((item) => {
    const bounds = item.getBoundingClientRect();
    return bounds.top <= readingLine && bounds.bottom > readingLine;
    });

    const nextLink = section
      ? links.find((link) => link.hash === `#${section.id}`)
      : undefined;

    if (nextLink === activeLink) return;

    activeLink?.removeAttribute("aria-current");
    nextLink?.setAttribute("aria-current", "location");
    activeLink = nextLink;
  }

  function onScroll() {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(updateActiveLink);
  }

  function measureHeader() {
    navOffset = Math.ceil(header.getBoundingClientRect().height) + 12;
    document.documentElement.style.setProperty("--nav-offset", `${navOffset}px`);
    updateActiveLink();
  }

  new ResizeObserver(measureHeader).observe(header);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pageshow", measureHeader);
  measureHeader();
})();
(() => {
  const packageSelect = document.querySelector(
    '#project-inquiry select[name="package"]'
  );

  document.querySelectorAll("#pricing .plan-button[data-package]").forEach((link) => {
    link.addEventListener("click", () => {
      packageSelect.value = link.dataset.package;
    });
  });
})();
(() => {
  const form = document.querySelector("#project-inquiry");
  const button = form.querySelector(".inquiry-submit");
  const label = button.querySelector(".submit-label");
  const idleLabel = label.textContent.trim();
  const error = form.querySelector(".inquiry-error");
  const thanks = form.querySelector(".inquiry-thanks");
  const projectDescription = form.elements.namedItem("message");
  const inspiration = new URLSearchParams(window.location.search)
  .get("inspiration");

if (
  ["Northline", "Briefly", "Lamaa"].includes(inspiration) &&
  !projectDescription.value.trim()
) {
  projectDescription.value =
    arabicPage
      ? `أرغب في موقع مشابه لمشروع ${inspiration}.\n\n`
      : `I'm interested in a website similar to ${inspiration}.\n\n`;
}
const wordCounter = form.querySelector("#project-word-count");
const wordLimit = 150;

function updateProjectWordCount() {
  const text = projectDescription.value;
  const count = (text.match(/\S+/gu) || []).length;
  const extra = count - wordLimit;
  let message = "";

  if (extra > 0) {
    message = arabicPage
      ? `اختصر الوصف بمقدار ${extra} كلمة قبل الإرسال.`
      : `Remove ${extra} ${extra === 1 ? "word" : "words"} to send.`;
  } else if (text && count === 0) {
    message = arabicPage ? "يرجى وصف مشروعك." : "Please describe your project.";
  }

  wordCounter.textContent = `${count} / ${wordLimit} ${arabicPage ? "كلمة" : "words"}`;
  if (message) wordCounter.textContent += ` · ${message}`;

  wordCounter.classList.toggle("over-limit", extra > 0);
  projectDescription.setCustomValidity(message);
}

projectDescription.addEventListener("input", updateProjectWordCount);
form.addEventListener("reset", () => queueMicrotask(updateProjectWordCount));
window.addEventListener("pageshow", updateProjectWordCount);
updateProjectWordCount();
  thanks.querySelector(".inquiry-again").addEventListener("click", () => {
  form.reset();
  error.textContent = "";
  form.classList.remove("is-sent");
  thanks.hidden = true;
  form.elements.namedItem("name").focus();
});

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    updateProjectWordCount();
    if (!projectDescription.reportValidity()) return;
    if (button.disabled || form.classList.contains("is-sent")) return;

    error.textContent = "";
    button.disabled = true;
    label.textContent = arabicPage ? "جارٍ الإرسال…" : "Sending…";
    form.setAttribute("aria-busy", "true");
    const inquiry = new FormData(form);
    const clientName = String(inquiry.get("name") || "").trim();
    const selectedPackage = inquiry.get("package");

    try {
      const response = await postPortfolioForm(form.action, inquiry);

      if (!response.ok) {
        error.textContent = arabicPage
          ? (response.status === 429 ? "طلبات كثيرة. انتظر لحظة وحاول مرة أخرى." : "تعذر إرسال استفسارك. حاول مرة أخرى أو تواصل معي عبر LinkedIn.")
          : (response.status === 429 ? "Too many requests. Please wait a moment and try again." : "Your inquiry couldn’t be sent. Please try again or contact me on LinkedIn.");
        return;
      }
      thanks.querySelector(".thanks-title").textContent = arabicPage
         ? (clientName ? `شكرًا لتواصلك، ${clientName}!` : "شكرًا لتواصلك!")
         : (clientName ? `Thanks for reaching out, ${clientName}!` : "Thanks for reaching out!");

     thanks.querySelector(".thanks-message").textContent = arabicPage
         ? (selectedPackage === "Undecided"
             ? "سأراجع تفاصيل مشروعك وأرسل لك ترشيحًا للباقة المناسبة عبر البريد الإلكتروني."
             : `تم إرسال استفسارك عن باقة ${selectedPackage}. سأراجع تفاصيل مشروعك وأرد عليك عبر البريد الإلكتروني.`)
         : (selectedPackage === "Undecided"
             ? "I’ll review your project details and email you a package recommendation."
             : `Your inquiry about the ${selectedPackage} package has been sent. I’ll review your project details and reply by email.`);
      form.reset();
      form.classList.add("is-sent");
      window.trackPortfolioEvent?.("submit_inquiry", {
        package: selectedPackage
      });
      thanks.hidden = false;
      thanks.querySelector("h3").focus();
    } catch {
      error.textContent = arabicPage
        ? "تعذر التأكد من إرسال الاستفسار. تحقق من الاتصال بالإنترنت وحاول مرة أخرى."
        : "We couldn’t confirm your submission. Please check your connection and try again.";
    } finally {
     form.removeAttribute("aria-busy");
     button.disabled = false;
     label.textContent = idleLabel;
    }
  });

  // Reopen the form if the visitor chooses another package after submitting.
  document.querySelectorAll("#pricing .plan-button[data-package]").forEach((link) => {
    link.addEventListener("click", () => {
      thanks.hidden = true;
      form.classList.remove("is-sent");
    });
  });
})();
(() => {
  const header = document.querySelector("#site-header");

  function updateHeader() {
  const isScrolled = window.scrollY > 0;

  if (isScrolled) {
    header.querySelector(".nav-toggle")
      .setAttribute("aria-expanded", "false");
  }

  header.classList.toggle("is-scrolled", isScrolled);
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  window.addEventListener("pageshow", updateHeader);
  updateHeader();
})();
document.querySelectorAll("#experience .journey-list").forEach((journey) => {

  const stops = [...journey.querySelectorAll(".journey-stop")];
  const dots = stops.map(stop => stop.querySelector(".journey-dot"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  function updateJourney() {
    frame = 0;
    if (!journey.getClientRects().length) return;

    // Use a reading line slightly below the middle of the viewport.
    const readingLine = window.innerHeight * 0.6;
    const centers = dots.map(dot => {
      const rect = dot.getBoundingClientRect();
      return rect.top + rect.height / 2;
    });

    let current = -1;
    centers.forEach((center, index) => {
      if (center <= readingLine) current = index;
    });

    stops.forEach((stop, index) => {
      stop.classList.toggle("is-reached", index <= current);
      stop.classList.toggle("is-current", index === current);

      if (index === stops.length - 1) return;

      const length = centers[index + 1] - centers[index];
      const progress = (readingLine - centers[index]) / Math.max(1, length);
      const fill = reducedMotion.matches
        ? Number(index < current)
        : Math.max(0, Math.min(1, progress));

      stop.style.setProperty("--progress", fill.toFixed(3));
    });
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateJourney);
  }

  // Give each passage one quiet entrance when it first comes into view.
  const entrance = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      if (!reducedMotion.matches) {
        entry.target.animate(
          [
            { opacity: 0.45, transform: "translateY(14px)" },
            { opacity: 1, transform: "translateY(0)" }
          ],
          { duration: 480, easing: "ease-out" }
        );
      }

      entrance.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  journey.querySelectorAll(".journey-copy").forEach(copy => entrance.observe(copy));

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("pageshow", scheduleUpdate);
  reducedMotion.addEventListener("change", scheduleUpdate);
  new ResizeObserver(scheduleUpdate).observe(journey);
  updateJourney();
});
(() => {
  const group = document.querySelector("#contact-messages");
  const ticker = document.querySelector(".career-strip");
  const track = ticker?.querySelector(".tool-track");

  if (!group || !track) return;

  const messages = [...group.querySelectorAll("p")];
  const form = document.querySelector("#project-inquiry");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let current = 0;
  let timer;
  let inView = false;
  let motionStopped = false;

  const viewport = document.createElement("div");

  viewport.className = "ticker-viewport";
  viewport.tabIndex = 0;

  viewport.setAttribute("role", "group");
  viewport.setAttribute(
    "aria-label",
    arabicPage ? "شريط الخبرات" : "Career highlights"
  );

  track.id = "career-track";
  track.before(viewport);
  viewport.append(track);

  ticker.removeAttribute("tabindex");

  const contactButton = document.createElement("button");

  contactButton.type = "button";
  contactButton.className = "motion-toggle contact-motion-toggle";

  contactButton.setAttribute(
    "aria-controls",
    "career-track contact-messages"
  );

  contactButton.dir = arabicPage ? "rtl" : "ltr";

  contactButton.addEventListener("click", () => {
    motionStopped = !motionStopped;
    updateMotion();
  });

  group.after(contactButton);
  ticker.classList.add("motion-ready");

  function updateMotion() {
    document.documentElement.classList.toggle(
      "motion-paused",
      motionStopped
    );

    const label = motionStopped
      ? (arabicPage ? "استئناف الحركة" : "Resume motion")
      : (arabicPage ? "إيقاف الحركة" : "Stop motion");

    contactButton.textContent = label;
    contactButton.hidden = reducedMotion.matches;

    scheduleNext();
  }

  function scheduleNext() {
    clearTimeout(timer);

    if (
      !inView ||
      document.hidden ||
      reducedMotion.matches ||
      motionStopped ||
      form.matches(":focus-within") ||
      messages.length < 2
    ) return;

    timer = setTimeout(() => {
      messages[current].classList.remove("is-current");

      current = (current + 1) % messages.length;

      messages[current].classList.add("is-current");

      scheduleNext();
    }, 7000);
  }

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    scheduleNext();
  }, { threshold: 0.5 });

  observer.observe(group);

  form.addEventListener("focusin", scheduleNext);
  form.addEventListener("focusout", () => queueMicrotask(scheduleNext));

  document.addEventListener("visibilitychange", scheduleNext);
  reducedMotion.addEventListener("change", updateMotion);

  updateMotion();
})();

(() => {
  const chat = document.querySelector(".portfolio-chat");
  const launcher = chat.querySelector(".chat-launch");
  const panel = chat.querySelector(".chat-panel");

  chat.querySelector(".chat-log").tabIndex = 0;

  function updateKeyboardOverlap() {
    const focused = document.activeElement;

    const keyboardFocus = focused instanceof HTMLElement &&
      !chat.contains(focused) &&
      focused.matches(":is(a, button, input, select, textarea, summary, [tabindex='0']):focus-visible");

    let overlapping = false;

    if (panel.hidden && keyboardFocus) {
      const a = launcher.getBoundingClientRect();
      const b = focused.getBoundingClientRect();

      overlapping = a.left < b.right &&
        a.right > b.left &&
        a.top < b.bottom &&
        a.bottom > b.top;
    }

    chat.classList.toggle("is-keyboard-overlap", overlapping);
  }

  document.addEventListener("focusin", updateKeyboardOverlap);

  document.addEventListener("focusout", () =>
    queueMicrotask(updateKeyboardOverlap)
  );

  window.addEventListener("scroll", updateKeyboardOverlap, {
    passive: true
  });

  window.addEventListener("resize", updateKeyboardOverlap);
})();
document.querySelectorAll(".project-media").forEach((media) => {
  const buttons = media.querySelectorAll("[data-preview]");
  const images = media.querySelectorAll("[data-preview-image]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.preview;

      buttons.forEach((item) => {
        item.setAttribute(
          "aria-pressed",
          String(item.dataset.preview === selected)
        );
      });

      images.forEach((image) => {
        image.hidden = image.dataset.previewImage !== selected;
      });
    });
  });
});
// Append once at the end of script.js. Without JS, descriptions stay visible.
;(() => {
  const root = document.querySelector(".zr-skills");
  if (!root || root.classList.contains("zr-ready")) return;

  const note = document.createElement("div");
  note.id = "zr-skill-note";
  note.className = "zr-note";
  note.setAttribute("role", "status");
  note.setAttribute("aria-atomic", "true");

  const skills = [...root.querySelectorAll(".tech-stack-list li")].map(item => {
    const name = item.querySelector("bdi").textContent;
    const description = item.querySelector("span").textContent;
    const button = document.createElement("button");
    button.type = "button";
    button.dir = "auto";
    button.setAttribute("aria-controls", note.id);
    button.textContent = name;
    item.replaceChildren(button);
    return { name, description, button };
  });
  if (!skills.length) return;

  let current;
  function show(skill) {
    if (current === skill) return;
    current = skill;
    for (const entry of skills) {
      entry.button.setAttribute("aria-pressed", String(entry === skill));
    }
    const body = document.createElement("div");
    body.className = "zr-fade";
    const title = document.createElement("strong");
    title.textContent = skill.name;
    body.append(title, skill.description);
    note.replaceChildren(body);
  }

  for (const skill of skills) {
    skill.button.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") show(skill);
    });
    skill.button.addEventListener("focus", () => show(skill));
    skill.button.addEventListener("click", () => show(skill));
  }
  root.classList.add("zr-ready");
  root.append(note);
  show(skills[0]);
})();