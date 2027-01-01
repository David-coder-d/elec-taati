const FORMSPREE_ENDPOINT = ""; // مثال: "https://formspree.io/f/abcdwxyz"

const translations = {
  fr: {
    navServices: "Services", navMethod: "Comment ça marche", navAbout: "À propos", navContact: "Demander un diagnostic",
    eyebrow: "RÉPARATION • ÉLECTRONIQUE • INFORMATIQUE", heroTitle: "Redonnez vie à<br><em>vos appareils.</em>",
    heroLead: "Réparation électronique spécialisée, diagnostic précis et approche soignée — pour vos appareils du quotidien comme pour leurs composants les plus techniques.",
    heroCta: "Parler de ma réparation", heroSecondary: "Découvrir les services", heroNote: "Basé à Belley · Appareils envoyés par colis",
    trust1: "Expertise électronique", trust2: "Diagnostic méthodique", trust3: "Prise en charge à distance", trust4: "Approche sur mesure",
    servicesKicker: "CE QUE NOUS RÉPARONS", servicesTitle: "La bonne expertise<br><em>pour chaque appareil.</em>",
    servicesIntro: "Du dépannage courant aux interventions électroniques plus poussées, chaque demande commence par l'écoute et le diagnostic.",
    s1Title: "Cartes mères & circuits", s1Text: "Diagnostic de cartes électroniques, recherche de panne et réparation de composants lorsque cela est possible.",
    s2Title: "Smartphones & tablettes", s2Text: "Prise en charge des pannes matérielles et électroniques sur téléphones et tablettes.",
    s3Title: "Ordinateurs & portables", s3Text: "Dépannage informatique, diagnostic matériel et assistance pour ordinateurs fixes et portables.",
    s4Title: "Montres & appareils connectés", s4Text: "Évaluation des dysfonctionnements sur montres électroniques et autres appareils connectés.",
    s5Title: "Assistance informatique", s5Text: "Aide technique, configuration, résolution de problèmes et accompagnement informatique.",
    s6Title: "Pièces & accessoires", s6Text: "Recherche et vente de pièces détachées et accessoires adaptés à votre équipement.",
    s7Title: "Électroménager", s7Text: "Diagnostic et dépannage de petits et grands appareils électroménagers, selon la panne et la faisabilité.",
    serviceDisclaimer: "Chaque réparation dépend du modèle, de l'état de l'appareil, de la disponibilité des pièces et du résultat du diagnostic.",
    methodKicker: "SIMPLE & TRANSPARENT", methodTitle: "Votre appareil.<br><em>Notre attention.</em>",
    methodIntro: "Vous pouvez nous faire parvenir votre appareil par colis. Nous échangeons avec vous avant toute intervention.", methodLink: "Démarrer une demande",
    step1Title: "Décrivez le problème", step1Text: "Indiquez le type d'appareil, son modèle et les symptômes observés.",
    step2Title: "Envoyez votre appareil", step2Text: "Après un premier échange, les modalités d'envoi par colis sont convenues.",
    step3Title: "Diagnostic & proposition", step3Text: "La panne est étudiée et une proposition vous est communiquée avant réparation.",
    step4Title: "Réparation & retour", step4Text: "Après votre accord, l'intervention est réalisée puis l'appareil vous est retourné.",
    aboutKicker: "L'ESPRIT ÉLEC TAATI", aboutTitle: "La précision<br>au cœur du geste.",
    aboutText: "ÉLEC TAATI place le diagnostic et le soin technique au centre de chaque intervention. Notre priorité : comprendre la panne, vous expliquer les possibilités et rechercher une solution adaptée à votre appareil.",
    founder: "Fondateur · ÉLEC TAATI",
    contactKicker: "PARLONS DE VOTRE APPAREIL", contactTitle: "Une panne à<br><em>résoudre ?</em>",
    contactText: "Présentez-nous votre appareil et le problème rencontré. Nous pourrons échanger sur les prochaines étapes.",
    locationLabel: "Zone d'activité", formTitle: "Décrivez votre besoin", nameLabel: "Votre nom", emailLabel: "Votre e-mail",
    deviceLabel: "Type d'appareil", choose: "Choisir un appareil", optPhone: "Smartphone / tablette", optComputer: "Ordinateur",
    optBoard: "Carte électronique", optWatch: "Montre connectée", other: "Autre", problemLabel: "Description du problème",
    sendButton: "Préparer ma demande", formNote: "Formulaire de démonstration : aucun message n'est envoyé ni enregistré pour le moment.",
    footerLine: "La technologie entre de bonnes mains.",
    formAlert: "Le formulaire est actuellement une démonstration. Aucun message n'a été envoyé.",
    formSending: "Envoi en cours...", formSent: "Votre demande a bien été envoyée. Nous vous répondrons rapidement.",
    formError: "Une erreur est survenue lors de l'envoi. Veuillez réessayer."
  },
  en: {
    navServices: "Services", navMethod: "How it works", navAbout: "About", navContact: "Request a diagnosis",
    eyebrow: "REPAIR • ELECTRONICS • IT", heroTitle: "Bring your devices<br><em>back to life.</em>",
    heroLead: "Specialized electronics repair, careful diagnostics and a thoughtful approach — for everyday devices and their most technical components.",
    heroCta: "Discuss my repair", heroSecondary: "Explore services", heroNote: "Based in Belley · Devices accepted by parcel",
    trust1: "Electronics expertise", trust2: "Methodical diagnosis", trust3: "Remote intake", trust4: "Tailored approach",
    servicesKicker: "WHAT WE REPAIR", servicesTitle: "The right expertise<br><em>for every device.</em>",
    servicesIntro: "From everyday troubleshooting to advanced electronic work, every request starts with listening and diagnosis.",
    s1Title: "Motherboards & circuits", s1Text: "Electronic board diagnostics, fault tracing and component-level repair where feasible.",
    s2Title: "Phones & tablets", s2Text: "Hardware and electronic fault assessment for smartphones and tablets.",
    s3Title: "Desktop & laptop computers", s3Text: "IT troubleshooting, hardware diagnostics and support for desktop and laptop computers.",
    s4Title: "Watches & connected devices", s4Text: "Assessment of faults in electronic watches and other connected devices.",
    s5Title: "IT assistance", s5Text: "Technical help, setup, problem solving and computer support.",
    s6Title: "Parts & accessories", s6Text: "Sourcing and sale of spare parts and accessories suited to your equipment.",
    s7Title: "Home appliances", s7Text: "Diagnostics and repair of small and large household appliances, depending on the fault and feasibility.",
    serviceDisclaimer: "Every repair depends on the model, device condition, parts availability and diagnostic findings.",
    methodKicker: "SIMPLE & CLEAR", methodTitle: "Your device.<br><em>Our attention.</em>",
    methodIntro: "You can send your device to us by parcel. We discuss the process with you before any work begins.", methodLink: "Start a request",
    step1Title: "Tell us what happened", step1Text: "Share the device type, model and symptoms you have noticed.",
    step2Title: "Send your device", step2Text: "After an initial discussion, we agree on the parcel shipping arrangements.",
    step3Title: "Diagnosis & proposal", step3Text: "We investigate the fault and share a proposal before carrying out the repair.",
    step4Title: "Repair & return", step4Text: "Once you approve, the repair is completed and your device is sent back.",
    aboutKicker: "THE ÉLEC TAATI APPROACH", aboutTitle: "Precision<br>in every detail.",
    aboutText: "At ÉLEC TAATI, diagnosis and technical care are central to every job. Our priority is to understand the fault, explain the options and look for a solution suited to your device.",
    founder: "Founder · ÉLEC TAATI",
    contactKicker: "LET'S TALK ABOUT YOUR DEVICE", contactTitle: "Something not<br><em>working?</em>",
    contactText: "Tell us about your device and the issue you are experiencing. We can discuss the next steps.",
    locationLabel: "Service area", formTitle: "Describe your request", nameLabel: "Your name", emailLabel: "Your email",
    deviceLabel: "Device type", choose: "Select a device", optPhone: "Smartphone / tablet", optComputer: "Computer",
    optBoard: "Circuit board", optWatch: "Smartwatch", other: "Other", problemLabel: "Describe the issue",
    sendButton: "Prepare my request", formNote: "Demo form: no message is sent or stored at this time.",
    footerLine: "Technology in good hands.",
    formAlert: "This form is currently a demo. No message was sent.",
    formSending: "Sending...", formSent: "Your request has been sent. We will get back to you soon.",
    formError: "Something went wrong while sending. Please try again."
  },
  fa: {
    navServices: "خدمات", navMethod: "مراحل کار", navAbout: "درباره ما", navContact: "درخواست بررسی",
    eyebrow: "تعمیرات • الکترونیک • کامپیوتر", heroTitle: "به دستگاه‌هایتان<br><em>دوباره جان بدهید.</em>",
    heroLead: "تعمیر تخصصی الکترونیک، عیب‌یابی دقیق و رسیدگی حرفه‌ای؛ برای دستگاه‌های روزمره و پیچیده‌ترین قطعات آن‌ها.",
    heroCta: "درباره تعمیر دستگاه من", heroSecondary: "مشاهده خدمات", heroNote: "مستقر در بِله · دریافت دستگاه از طریق ارسال پستی",
    trust1: "تخصص الکترونیک", trust2: "عیب‌یابی اصولی", trust3: "پذیرش از راه دور", trust4: "راهکار متناسب با دستگاه",
    servicesKicker: "چه دستگاه‌هایی را تعمیر می‌کنیم", servicesTitle: "تخصص مناسب<br><em>برای هر دستگاه.</em>",
    servicesIntro: "از رفع اشکال‌های معمول تا تعمیرات تخصصی الکترونیک، هر درخواست با شنیدن توضیحات و عیب‌یابی آغاز می‌شود.",
    s1Title: "مادربرد و مدارهای الکترونیکی", s1Text: "بررسی بردهای الکترونیکی، پیدا کردن منشأ خرابی و تعمیر قطعات در صورت امکان.",
    s2Title: "موبایل و تبلت", s2Text: "بررسی و رسیدگی به ایرادهای سخت‌افزاری و الکترونیکی تلفن همراه و تبلت.",
    s3Title: "کامپیوتر و لپ‌تاپ", s3Text: "عیب‌یابی سخت‌افزاری، رفع اشکال و پشتیبانی رایانه‌های رومیزی و قابل‌حمل.",
    s4Title: "ساعت و دستگاه‌های هوشمند", s4Text: "بررسی ایرادهای ساعت‌های الکترونیکی و دیگر دستگاه‌های متصل و هوشمند.",
    s5Title: "پشتیبانی کامپیوتر", s5Text: "کمک فنی، راه‌اندازی، رفع مشکلات و پشتیبانی رایانه.",
    s6Title: "قطعات و لوازم جانبی", s6Text: "جست‌وجو و عرضه قطعات یدکی و لوازم جانبی متناسب با دستگاه شما.",
    s7Title: "تعمیر لوازم خانگی", s7Text: "عیب‌یابی و تعمیر لوازم خانگی کوچک و بزرگ، با توجه به نوع خرابی و امکان تعمیر.",
    serviceDisclaimer: "امکان تعمیر به مدل و وضعیت دستگاه، موجودی قطعات و نتیجه عیب‌یابی بستگی دارد.",
    methodKicker: "ساده و شفاف", methodTitle: "دستگاه شما؛<br><em>با دقت ما.</em>",
    methodIntro: "می‌توانید دستگاه خود را از طریق پست برای ما ارسال کنید. پیش از هر اقدامی، مراحل را با شما هماهنگ می‌کنیم.", methodLink: "شروع درخواست",
    step1Title: "مشکل را توضیح دهید", step1Text: "نوع دستگاه، مدل و نشانه‌های خرابی را برای ما بنویسید.",
    step2Title: "دستگاه را ارسال کنید", step2Text: "پس از گفت‌وگوی اولیه، روش و شرایط ارسال پستی هماهنگ می‌شود.",
    step3Title: "عیب‌یابی و اعلام پیشنهاد", step3Text: "ایراد بررسی می‌شود و پیش از تعمیر، نتیجه و پیشنهاد به شما اعلام خواهد شد.",
    step4Title: "تعمیر و بازگشت دستگاه", step4Text: "پس از تأیید شما، تعمیر انجام و دستگاه برایتان بازگردانده می‌شود.",
    aboutKicker: "نگاه ÉLEC TAATI", aboutTitle: "دقت،<br>در قلب هر تعمیر.",
    aboutText: "در ÉLEC TAATI عیب‌یابی و دقت فنی اساس هر مداخله است. اولویت ما شناخت ایراد، توضیح راه‌حل‌های ممکن و یافتن روشی متناسب با دستگاه شماست.",
    founder: "بنیان‌گذار · ÉLEC TAATI",
    contactKicker: "درباره دستگاهتان صحبت کنیم", contactTitle: "دستگاهتان<br><em>دچار مشکل شده؟</em>",
    contactText: "دستگاه و مشکلی را که با آن روبه‌رو شده‌اید معرفی کنید تا درباره مراحل بعدی گفت‌وگو کنیم.",
    locationLabel: "محدوده فعالیت", formTitle: "نیازتان را توضیح دهید", nameLabel: "نام شما", emailLabel: "ایمیل شما",
    deviceLabel: "نوع دستگاه", choose: "انتخاب دستگاه", optPhone: "موبایل / تبلت", optComputer: "کامپیوتر",
    optBoard: "برد الکترونیکی", optWatch: "ساعت هوشمند", other: "سایر", problemLabel: "شرح مشکل",
    sendButton: "آماده‌سازی درخواست", formNote: "این فرم در حال حاضر نمایشی است و هیچ پیامی ارسال یا ذخیره نمی‌شود.",
    footerLine: "فناوری در دستانی مطمئن.",
    formAlert: "این فرم فعلاً نمایشی است و هیچ پیامی ارسال نشد.",
    formSending: "در حال ارسال...", formSent: "درخواست شما با موفقیت ارسال شد. به‌زودی پاسخ می‌دهیم.",
    formError: "ارسال درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید."
  }
};

function setLanguage(lang) {
  const t = translations[lang] || translations.fr;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) el.innerHTML = t[key];
  });
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
}

document.querySelectorAll(".lang-switch button").forEach((b) => {
  b.addEventListener("click", () => setLanguage(b.dataset.lang));
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  });
});

const form = document.getElementById("requestForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const lang = translations[document.documentElement.lang] ? document.documentElement.lang : "fr";
  const t = translations[lang];

  if (!FORMSPREE_ENDPOINT) {
    statusEl.textContent = t.formAlert;
    return;
  }

  statusEl.textContent = t.formSending;
  const payload = Object.fromEntries(new FormData(form).entries());
  payload.language = lang;

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Request failed");
    statusEl.textContent = t.formSent;
    form.reset();
  } catch {
    statusEl.textContent = t.formError;
  }
});

setLanguage("fr");
