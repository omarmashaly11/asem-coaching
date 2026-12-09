import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import coachOne from "./assets/coach-1.jpg";
import coachTwo from "./assets/coach-2.jpg";
import coachThree from "./assets/coach-3.jpg";
import fatLossImage from "./assets/goal-fat-loss.jpg";
import generalFitnessImage from "./assets/goal-general-fitness.jpg";
import muscleBuildingImage from "./assets/goal-muscle-building.jpg";
import testimonialOne from "./assets/testimonial-1.jpg";
import testimonialTwo from "./assets/testimonial-2.jpg";
import testimonialThree from "./assets/testimonial-3.jpg";

const CONTACT = {
  whatsapp: "201067085885",
  displayPhone: "+20 106 7085885",
} as const;
const WHATSAPP_NUMBER = CONTACT.whatsapp;
const generalMessage =
  "مرحبًا كابتن عاصم، مهتم ببرامج ASSEM Coaching وعايز أعرف أنسب باقة لهدفي. ممكن تساعدني؟";
const generalWhatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(generalMessage)}`;

type IconName = "arrow" | "cap" | "check" | "chevron" | "close" | "gallery" | "menu";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <path d="m9 18 6-6-6-6" />,
    cap: (
      <>
        <path d="m2 10 10-5 10 5-10 5z" />
        <path d="M6 12.5V17c3.5 2.5 8.5 2.5 12 0v-4.5M22 10v6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m6 9 6 6 6-6" />,
    close: <path d="M18 6 6 18M6 6l12 12" />,
    gallery: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9" r="1.5" />
        <path d="m21 15-5-5L5 20" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  };
  return (
    <svg
      aria-hidden="true"
      className={name === "arrow" ? "directional-arrow" : undefined}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.821 9.821 0 0 1 7.021 2.91 9.825 9.825 0 0 1 2.9 7.025c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.3-1.654a11.882 11.882 0 0 0 5.69 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

const navLinks = [
  ["الرئيسية", "home"],
  ["عن المدرب", "about"],
  ["الباقات", "pricing"],
  ["الأسئلة الشائعة", "faq"],
];

type Language = "ar" | "en";

function LanguageToggle({ language, onToggle }: { language: Language; onToggle: () => void }) {
  return (
    <button
      className="icon-button language-toggle"
      type="button"
      aria-label={language === "ar" ? "التبديل إلى الإنجليزية" : "Switch to Arabic"}
      onClick={onToggle}
    >
      {language === "ar" ? "EN" : "AR"}
    </button>
  );
}

function Header({
  language,
  onToggleLanguage,
}: {
  language: Language;
  onToggleLanguage: () => void;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-open", open);
    return () => document.body.classList.remove("mobile-nav-open");
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" onClick={close} aria-label="ASSEM Coaching - الرئيسية">
            <span className="brand-mark">A</span>
            <span>
              ASSEM <b>COACHING</b>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="التنقل الرئيسي">
            {navLinks.map(([label, id]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <LanguageToggle language={language} onToggle={onToggleLanguage} />
            <a className="button button-primary header-cta" href="#pricing">
              احجز برنامجك الآن
            </a>
            <button
              className="icon-button menu-button"
              type="button"
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((current) => !current)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <div
        id="mobile-navigation"
        className={`mobile-menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        onClick={close}
      >
        <nav
          className="container"
          aria-label="التنقل للهاتف"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="mobile-menu-head">
            <span>ASSEM COACHING</span>
            <button
              className="mobile-menu-close"
              type="button"
              onClick={close}
              aria-label="إغلاق القائمة"
            >
              <Icon name="close" size={22} />
            </button>
          </div>
          {navLinks.map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={close}>
              {label}
              <Icon name="arrow" size={18} />
            </a>
          ))}
          <div className="mobile-controls">
            <span>{language === "ar" ? "اللغة" : "Language"}</span>
            <LanguageToggle language={language} onToggle={onToggleLanguage} />
          </div>
          <a className="button button-primary" href="#pricing" onClick={close}>
            احجز برنامجك الآن
          </a>
        </nav>
      </div>
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Hero({ language }: { language: Language }) {
  return (
    <section
      className="hero"
      id="home"
      style={{ "--hero-image": `url(${coachTwo})` } as CSSProperties}
    >
      <div className="container hero-content">
        <div className="hero-copy">
          <span className="hero-kicker">
            <span />
            تدريب أونلاين لمدة 3 شهور
          </span>
          <h1>
            {language === "ar" ? (
              <>
                جسمك اللي بتتمناه
                <br />
                يبدأ <em>بخطة صح.</em>
              </>
            ) : (
              <>
                The body you've always wanted
                <br />
                <em>starts with the right plan.</em>
              </>
            )}
          </h1>
          <p className="hero-lead">
            {language === "ar"
              ? "سواء هدفك تخسيس أو تضخيم أو لياقة أحسن، اختار برنامج ASSEM Coaching وابدأ خطتك الـ 3 شهور."
              : "Fat loss, muscle building, or better fitness — pick your ASSEM Coaching program and start your 3-month plan."}
          </p>
          <ul className="hero-points">
            {[
              "برامج تخسيس وتضخيم ولياقة عامة.",
              "خطط غذائية وتمرينية حسب الباقة.",
              "متابعة وشرح وتواصل عبر واتساب.",
            ].map((item) => (
              <li key={item}>
                <span>
                  <Icon name="check" size={16} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="button button-primary" href="#pricing">
              اختار باقتك الآن
              <Icon name="arrow" size={18} />
            </a>
            <a className="button button-ghost" href="#how-it-works">
              تعرّف على طريقة الاشتراك
            </a>
          </div>
          <p className="hero-note">جميع البرامج لمدة 3 شهور — الاشتراك والتواصل عبر واتساب.</p>
        </div>
      </div>
    </section>
  );
}

const goals = [
  {
    number: "01",
    title: "التخسيس",
    english: "Fat Loss",
    description: "اشتغل على تقليل الدهون وتحسين شكل جسمك من خلال خطة أكل وتمرين.",
    modalTitle: "Fat Loss — التخسيس",
    modalDescription:
      "التخسيس هو العمل على تقليل نسبة الدهون في الجسم وتحسين تركيبته، مع الحفاظ قدر الإمكان على الكتلة العضلية. يناسب الأشخاص اللي هدفهم تقليل الدهون وتحسين شكل الجسم.",
    image: fatLossImage,
    imagePosition: "center",
  },
  {
    number: "02",
    title: "التضخيم",
    english: "Muscle Building",
    description: "اتبع خطة تمرين ونظام غذائي يساعدوك على العمل نحو زيادة الكتلة العضلية.",
    modalTitle: "Muscle Building — التضخيم",
    modalDescription:
      "التضخيم هو العمل على زيادة الكتلة العضلية وحجم العضلات بشكل تدريجي. يناسب الأشخاص اللي هدفهم بناء عضلات أكثر وتطوير القوة والحجم العضلي.",
    image: muscleBuildingImage,
    imagePosition: "center 32%",
  },
  {
    number: "03",
    title: "اللياقة العامة",
    english: "General Fitness",
    description: "طوّر لياقتك البدنية وحسّن مستوى نشاطك وأداءك في التمرين.",
    modalTitle: "General Fitness — اللياقة العامة",
    modalDescription:
      "اللياقة العامة هي تحسين مستوى القدرات البدنية المختلفة مثل القوة والتحمل والمرونة والقدرة على الحركة. تناسب الأشخاص اللي هدفهم الحفاظ على نشاطهم البدني وتحسين مستوى لياقتهم بشكل عام.",
    image: generalFitnessImage,
    imagePosition: "center 27%",
  },
];

function Goals() {
  const [activeGoal, setActiveGoal] = useState<(typeof goals)[number] | null>(null);
  const pointerStart = useRef(0);

  useEffect(() => {
    if (!activeGoal) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveGoal(null);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeGoal]);

  return (
    <section className="section goals-section">
      <div className="container">
        <SectionHeading
          eyebrow="أهداف التدريب"
          title="هدفك إيه؟ خلينا نبدأ منه."
          description="كل جسم له هدف مختلف، وعشان كده برامج ASSEM Coaching بتغطي 3 أهداف أساسية تساعدك تختار الاتجاه المناسب ليك."
        />
        <div className="goals-grid">
          {goals.map((goal) => (
            <button
              type="button"
              className="goal-card"
              key={goal.title}
              onPointerDown={(event) => {
                pointerStart.current = event.clientX;
              }}
              onPointerUp={(event) => {
                if (Math.abs(event.clientX - pointerStart.current) < 8) setActiveGoal(goal);
              }}
              onClick={(event) => {
                if (event.detail === 0) setActiveGoal(goal);
              }}
              aria-label={`اعرف أكثر عن ${goal.title}`}
            >
              <div
                className="goal-image"
                style={{
                  backgroundImage: `url(${goal.image})`,
                  backgroundPosition: goal.imagePosition,
                }}
                role="img"
                aria-label={`تمرين ${goal.title}`}
              >
                <span>{goal.number}</span>
              </div>
              <div className="goal-body">
                <p>{goal.english}</p>
                <h3>{goal.title}</h3>
                <div className="goal-rule" />
                <p className="goal-description">{goal.description}</p>
                <span className="goal-more">
                  اعرف أكثر
                  <Icon name="arrow" size={16} />
                </span>
              </div>
            </button>
          ))}
        </div>
        {activeGoal && (
          <div
            className="goal-modal-backdrop"
            role="presentation"
            onMouseDown={() => setActiveGoal(null)}
          >
            <section
              className="goal-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="goal-modal-title"
              onMouseDown={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                type="button"
                aria-label="إغلاق النافذة"
                onClick={() => setActiveGoal(null)}
                autoFocus
              >
                <Icon name="close" size={20} />
              </button>
              <span className="eyebrow">هدفك التدريبي</span>
              <h3 id="goal-modal-title">{activeGoal.modalTitle}</h3>
              <p>{activeGoal.modalDescription}</p>
            </section>
          </div>
        )}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <SectionHeading
            eyebrow="عن المدرب"
            title="خطتك مع مدرب عنده أساس علمي."
            description="في ASSEM Coaching، التدريب مش مجرد جداول أكل وتمرين؛ هو برنامج مبني على أساس علمي، مع مراعاة هدفك وإمكانياتك."
          />
          <div className="credentials">
            <h3>Education &amp; Certifications</h3>
            {[
              "Bachelor's Degree in Physical Education – Tanta University.",
              "Sports Nutrition Diploma – EISNO.",
              "Certified Personal Trainer (CPT) – NASM.",
            ].map((credential) => (
              <div className="credential" key={credential}>
                <div className="credential-icon">
                  <Icon name="cap" size={22} />
                </div>
                <p dir="ltr">{credential}</p>
              </div>
            ))}
          </div>
          <p className="about-support">
            اختيارك للبرنامج المناسب هو أول خطوة، والفرق بين الباقات هو مستوى المتابعة والدعم اللي
            هتحصل عليه خلال رحلتك.
          </p>
        </div>
        <div className="coach-collage">
          <figure className="coach-main">
            <img src={coachOne} alt="الكابتن عاصم في صالة التدريب" />
          </figure>
          <figure>
            <img src={coachTwo} alt="الكابتن عاصم أثناء التدريب" />
          </figure>
          <figure>
            <img src={coachThree} alt="الكابتن عاصم في الجيم" />
          </figure>
          <span className="collage-label">ASSEM / COACH</span>
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["01", "اختار الباقة المناسبة ليك", "حدد مستوى المتابعة اللي يناسب احتياجاتك وميزانيتك."],
  ["02", "تواصل عبر واتساب", "اضغط على زر الباقة وابعت رسالة الحجز الجاهزة للمدرب."],
  [
    "03",
    "ابدأ برنامجك لمدة 3 شهور",
    "استلم تفاصيل برنامجك والشرح الخاص بيه عبر واتساب، حسب الباقة المختارة.",
  ],
];

const phoneStepTitles: Record<string, string> = {
  "01": "اختار باقتك",
  "02": "تواصل واتساب",
  "03": "ابدا برنامجك",
};

function HowItWorks() {
  return (
    <section className="section process-section" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="طريقة الاشتراك"
          title="ابدأ برنامجك في 3 خطوات بسيطة."
          description="من اختيار الباقة لحد استلام برنامجك، كل التواصل والمتابعة بيتموا من خلال واتساب."
          centered
        />
        <div className="steps">
          {steps.map(([number, title, description]) => (
            <article className="step" key={number}>
              <div className="step-number">{number}</div>
              <h3>
                <span className="step-title-default">{title}</span>
                <span className="step-title-phone">{phoneStepTitles[number]}</span>
              </h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Currency = "EGP" | "USD";

type Package = {
  name: "BASIC" | "Plus" | "VIP";
  prices: Record<Currency, number>;
  description: string;
  features: string[];
  support: string;
  button: string;
  featured?: boolean;
};

const packages: Package[] = [
  {
    name: "BASIC",
    prices: { EGP: 1000, USD: 20 },
    description: "ابدأ بخطتك وتدرّب بنفسك.",
    features: [
      "خطة أكل وتمرين تفصيلية لهدفك",
      "بدائل وجبات تناسب يومك بسهولة",
      "متابعة وتحديث كل أسبوعين كاملين",
      "ملف PDF جاهز ومرتب دايماً",
    ],
    support: "مناسبة ليك لو تقدر تلتزم بالبرنامج بنفسك ومش محتاج متابعة مستمرة.",
    button: "اشترك في باقة BASIC",
  },
  {
    name: "Plus",
    prices: { EGP: 3000, USD: 55 },
    description: "اتطور مع متابعة منتظمة من المدرب.",
    features: [
      "كل مميزات BASIC وأقوى",
      "متابعة أسبوعية تضمن استمرار حماسك",
      "تحديث خطتك وتقييم أدائك باستمرار",
      "دعم واتساب خلال أوقات العمل",
    ],
    support: "مناسبة ليك لو محتاج متابعة أسبوعية وتعديل خطتك حسب تطورك.",
    button: "اشترك في باقة Plus",
    featured: true,
  },
  {
    name: "VIP",
    prices: { EGP: 5000, USD: 93 },
    description: "متابعة شخصية ودعم يومي من المدرب.",
    features: [
      "كل مميزات Plus وأعلى مستوى",
      "متابعة ٣ مرات أسبوعياً ومراجعة",
      "تظبيط تكنيك التمرين بالفيديو مباشرة",
      "مكالمة أونلاين وتقرير شهري شامل",
    ],
    support: "مناسبة ليك لو عايز أعلى مستوى من المتابعة والدعم الشخصي.",
    button: "اشترك في باقة VIP",
  },
];

function PricingCard({
  item,
  currency,
  active,
}: {
  item: Package;
  currency: Currency;
  active: boolean;
}) {
  const price = item.prices[currency];
  const message = `مرحبًا كابتن عاصم 👋\n\nأنا مهتم بالاشتراك في باقة ${item.name}.\n\nالسعر: ${currency === "EGP" ? `${price} جنيه مصري` : `$${price}`} لمدة 3 شهور.\n\nممكن أعرف تفاصيل الحجز والخطوات المطلوبة للبدء؟`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  return (
    <article
      className={`pricing-card ${item.featured ? "featured" : ""} ${active ? "is-active" : ""}`}
    >
      {item.featured && <span className="popular-badge">الأكثر طلباً</span>}
      <div className="package-top">
        <div>
          <span>ASSEM COACHING</span>
          <h3 dir="ltr">{item.name}</h3>
        </div>
        <span className="package-index">0{packages.indexOf(item) + 1}</span>
      </div>
      <p className="package-description">{item.description}</p>
      <div className="price">
        <strong>
          {currency === "USD" ? "$" : ""}
          {price.toLocaleString("en-US")}
        </strong>
        {currency === "EGP" && <span>EGP</span>}
      </div>
      <p className="duration">لمدة 3 شهور</p>
      <div className="package-rule" />
      <ul className="feature-list">
        {item.features.map((feature) => (
          <li className={feature.includes("بدون متابعة") ? "limitation" : ""} key={feature}>
            <span>
              <Icon name={feature.includes("بدون متابعة") ? "close" : "check"} size={15} />
            </span>
            {feature}
          </li>
        ))}
      </ul>
      <p className="package-support">{item.support}</p>
      <a className="button package-button" href={url} target="_blank" rel="noreferrer">
        <WhatsAppIcon size={20} />
        {item.button}
      </a>
    </article>
  );
}

function Pricing() {
  const [currency, setCurrency] = useState<Currency>("EGP");
  const [activePackage, setActivePackage] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const updateActivePackage = () => {
    const carousel = carouselRef.current;
    if (!carousel || window.innerWidth > 780) return;
    const center = carousel.getBoundingClientRect().left + carousel.clientWidth / 2;
    const cards = Array.from(carousel.querySelectorAll<HTMLElement>(".pricing-card"));
    const nearest = cards.reduce(
      (best, card, index) => {
        const rect = card.getBoundingClientRect();
        const distance = Math.abs(rect.left + rect.width / 2 - center);
        return distance < best.distance ? { index, distance } : best;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    );
    setActivePackage(nearest.index);
  };

  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <SectionHeading
          eyebrow="الباقات والأسعار"
          title="اختار مستوى المتابعة المناسب ليك."
          description="3 باقات مختلفة، كل واحدة بتقدم مستوى مختلف من الدعم والمتابعة. اختار اللي يناسب احتياجاتك وابدأ برنامجك لمدة 3 شهور."
          centered
        />
        <div className="pricing-controls">
          <div className="currency-switcher" role="group" aria-label="اختيار العملة">
            {(["EGP", "USD"] as Currency[]).map((option) => (
              <button
                type="button"
                key={option}
                className={currency === option ? "active" : ""}
                aria-pressed={currency === option}
                onClick={() => setCurrency(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <p className="pricing-note">
            جميع الأسعار لمدة 3 شهور — الدفع بالجنيه المصري أو ما يعادله بالدولار الأمريكي.
          </p>
        </div>
        <div className="pricing-grid" ref={carouselRef} onScroll={updateActivePackage}>
          {packages.map((item, index) => (
            <PricingCard
              item={item}
              currency={currency}
              active={activePackage === index}
              key={item.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const testimonials = [
  {
    image: testimonialTwo,
    arabic:
      "بصراحة، ماكنتش متخيل أوصل للنتيجة دي. بدأت التمرين بهدف خسارة شوية وزن، لكن بفضل مجهودك ومتابعتك قدرت أحقق تغيير كبير جدًا. مش عارف أشكرك إزاي، تستحق كل التقدير، وشكرًا من القلب يا كابتن على كل اللي قدمته ❤️",
    english:
      "Honestly, I never imagined I would reach this result. I started training to lose a little weight, but thanks to your effort and follow-up, I achieved a huge transformation. I cannot thank you enough—you deserve all the appreciation. Thank you from the heart, coach, for everything you have done ❤️",
  },
  {
    image: testimonialOne,
    arabic:
      "كنت بعاني من ثبات وضعف في الوزن، لكن من أول شهر مع نظام التمرين والتغذية قدرت أحقق تقدم ملحوظ في القوة واللياقة. الحمد لله، والنتائج لسه مستمرة ❤️",
    english:
      "I was struggling with stagnant and low body weight, but from the first month with the training and nutrition plan, I made noticeable progress in strength and fitness. Thank God, and the results are still continuing ❤️",
  },
  {
    image: testimonialThree,
    arabic:
      "فخور جداً بالنتيجة اللي وصلتلها ومكمل إن شاء الله. الاهتمام وتقسيمة الشغل والمتابعة المستمرة عملوا فرق كبير معايا. من نجاح لنجاح بإذن الله",
    english:
      "I am very proud of the result I have achieved, and I will keep going, God willing. The care, structured plan, and continuous follow-up made a big difference for me. From one success to another, God willing.",
  },
] as const;

function Testimonials({ language }: { language: Language }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const swipeStart = useRef<number | null>(null);

  const moveTestimonial = (direction: 1 | -1) => {
    setActiveTestimonial((current) => (current + direction + 3) % 3);
  };

  const showTestimonial = (index: number) => {
    setActiveTestimonial(index);
  };

  const moveFromSwipe = (clientX: number) => {
    if (swipeStart.current === null) return;
    const distance = clientX - swipeStart.current;
    if (Math.abs(distance) < 35) return;
    swipeStart.current = null;
    const rtl = document.documentElement.dir === "rtl";
    moveTestimonial((rtl ? distance > 0 : distance < 0) ? 1 : -1);
  };

  const finishSwipe = (clientX: number) => {
    moveFromSwipe(clientX);
    swipeStart.current = null;
  };

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="تجارب حقيقية فقط"
          title="آراء عملائنا"
          description="هذا القسم مخصص لإضافة آراء ونتائج عملائنا الحقيقية عند توفرها."
          centered
        />
        <div
          className="testimonials-grid"
          onPointerDown={(event) => {
            swipeStart.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse" || event.buttons === 1) {
              moveFromSwipe(event.clientX);
            }
          }}
          onPointerUp={(event) => finishSwipe(event.clientX)}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
          onTouchStart={(event) => {
            swipeStart.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchMove={(event) => {
            const touch = event.touches[0];
            if (touch) moveFromSwipe(touch.clientX);
          }}
          onTouchEnd={(event) => {
            const touch = event.changedTouches[0];
            if (touch) finishSwipe(touch.clientX);
          }}
        >
          {testimonials.map((testimonial, index) => {
            const deckPosition =
              index === activeTestimonial
                ? "is-front"
                : index === (activeTestimonial + 1) % 3
                  ? "is-behind"
                  : "is-hidden";
            return (
              <article
                className={`testimonial-card ${deckPosition}`}
                aria-hidden={index !== activeTestimonial}
                key={testimonial.image}
              >
                <img
                  className="transformation-placeholder testimonial-photo"
                  src={testimonial.image}
                  alt={language === "ar" ? "صورة قبل وبعد" : "Before and after"}
                />
                <div className="testimonial-placeholder-copy">
                  <p>{language === "ar" ? testimonial.arabic : testimonial.english}</p>
                </div>
              </article>
            );
          })}
        </div>
        <div className="testimonial-dots" aria-label="اختيار رأي العميل">
          {[0, 1, 2].map((index) => (
            <button
              type="button"
              className={activeTestimonial === index ? "is-active" : ""}
              aria-label={`عرض الرأي ${index + 1}`}
              aria-current={activeTestimonial === index ? "true" : undefined}
              onClick={() => showTestimonial(index)}
              key={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  ["مدة الاشتراك كام؟", "جميع الباقات مدتها 3 شهور، والأسعار المعروضة هي إجمالي سعر الفترة كاملة."],
  [
    "هل المتابعة والشرح بيكونوا من خلال الموقع؟",
    "لا، الموقع مخصص لعرض البرامج واختيار الباقة. شرح البرنامج والتواصل والمتابعة بالكامل بيتموا عبر واتساب.",
  ],
  [
    "إيه الفرق بين الباقات الثلاث؟",
    <>
      BASIC: خطة أكل وتمرين تفصيلية لهدفك، بدائل وجبات تناسب يومك، متابعة وتحديث كل أسبوعين، وملف
      PDF جاهز ومرتب.
      <br />
      Plus: كل مميزات BASIC وأقوى، متابعة أسبوعية، تحديث خطتك وتقييم أدائك باستمرار، ودعم واتساب خلال
      أوقات العمل.
      <br />
      VIP: كل مميزات Plus وأعلى مستوى، متابعة ٣ مرات أسبوعياً ومراجعة، تظبيط تكنيك التمرين بالفيديو
      مباشرة، ومكالمة أونلاين وتقرير شهري شامل.
    </>,
  ],
  [
    "هل لازم أكون مشترك في جيم؟",
    "لا، مش لازم تكون مشترك في جيم. مكان وطبيعة التمرين بيتم تحديدهم مع المدرب حسب هدفك وإمكانياتك.",
  ],
  [
    "هل النظام الغذائي ثابت لكل المتدربين؟",
    "لا، النظام الغذائي مش ثابت لكل المتدربين. باقة BASIC تشمل نظام الأكل الموجود ضمن البرنامج، وفي باقتي Plus وVIP بيكون النظام الغذائي مرن حسب ميزانيتك ووقتك.",
  ],
  ["هل أقدر أشترك من خارج مصر؟", "نعم، الأسعار متاحة بالجنيه المصري أو ما يعادله بالدولار الأمريكي."],
  [
    "إزاي أبدأ الاشتراك؟",
    "اختار الباقة المناسبة ليك واضغط على زر الاشتراك، هتفتح محادثة واتساب برسالة جاهزة للمدرب، وتقدر تكمل إجراءات الحجز من خلالها.",
  ],
  [
    "هل باقة BASIC فيها متابعة؟",
    "أيوه، باقة BASIC فيها متابعة وتحديث كل أسبوعين كاملين، ضمن خطة الأكل والتمرين وملف PDF الجاهز.",
  ],
] as const;

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const [sectionOpen, setSectionOpen] = useState(false);
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div className="faq-heading-wrap">
          <SectionHeading
            eyebrow="الأسئلة الشائعة"
            title="عندك سؤال قبل ما تبدأ؟"
            description="جمعنالك أهم الأسئلة اللي ممكن تحتاج تعرف إجابتها قبل اختيار باقتك."
          />
          <button
            className={`faq-section-toggle ${sectionOpen ? "is-open" : ""}`}
            type="button"
            aria-expanded={sectionOpen}
            aria-controls="faq-list"
            onClick={() => setSectionOpen(!sectionOpen)}
          >
            <span>{sectionOpen ? "إخفاء الأسئلة" : "عرض الأسئلة"}</span>
            <Icon name="chevron" size={18} />
          </button>
        </div>
        <div className={`accordion ${sectionOpen ? "section-open" : ""}`} id="faq-list">
          <div className="accordion-inner">
            {faqs.map(([question, answer], index) => {
              const expanded = open === index;
              return (
                <article className={`faq-item ${expanded ? "is-open" : ""}`} key={question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpen(expanded ? null : index)}
                    >
                      <span>
                        <i>{String(index + 1).padStart(2, "0")}</i>
                        {question}
                      </span>
                      <Icon name="chevron" size={20} />
                    </button>
                  </h3>
                  <div className="faq-answer" id={`faq-answer-${index}`}>
                    <div>
                      <p>{answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="final-bg" style={{ backgroundImage: `url(${coachThree})` }} />
      <div className="container final-content">
        <span className="eyebrow">ابدأ الآن</span>
        <h2>جاهز تبدأ رحلتك؟</h2>
        <h3>اختار باقتك وخد أول خطوة نحو هدفك.</h3>
        <p>
          سواء هدفك تخسيس أو تضخيم أو لياقة عامة، اختار مستوى المتابعة المناسب ليك وابدأ برنامجك
          لمدة 3 شهور.
        </p>
        <a
          className="button button-primary"
          href={generalWhatsapp}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsAppIcon />
          تواصل مع المدرب على واتساب
        </a>
        <small>شرح البرامج والتواصل والحجز عبر واتساب.</small>
      </div>
    </section>
  );
}

function CompactWhatsappPanel() {
  return (
    <section className="compact-whatsapp-section" aria-labelledby="whatsapp-info-title">
      <div className="container">
        <div className="whatsapp-panel">
          <div className="whatsapp-icon">
            <WhatsAppIcon size={24} />
          </div>
          <div>
            <h3 id="whatsapp-info-title">كل شيء عبر واتساب</h3>
            <p>
              الموقع مخصص للتعرف على البرامج واختيار الباقة وإرسال طلب الحجز. شرح البرنامج والمتابعة
              والتواصل مع المدرب بيتموا عبر واتساب.
            </p>
          </div>
          <a href={generalWhatsapp} target="_blank" rel="noreferrer" aria-label="تواصل عبر واتساب">
            <Icon name="arrow" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="#home">
            <span className="brand-mark">A</span>
            <span>
              ASSEM <b>COACHING</b>
            </span>
          </a>
          <p>برامج تخسيس وتضخيم ولياقة عامة، مع مستويات مختلفة من التدريب والمتابعة لمدة 3 شهور.</p>
        </div>
        <div>
          <h3>روابط سريعة</h3>
          <nav>
            {[
              ["الرئيسية", "home"],
              ["عن المدرب", "about"],
              ["الباقات", "pricing"],
              ["الأسئلة الشائعة", "faq"],
            ].map(([label, id]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h3>تواصل معنا</h3>
          <a className="footer-whatsapp" href={generalWhatsapp} target="_blank" rel="noreferrer">
            <WhatsAppIcon />
            <span>
              WhatsApp
              <small>{CONTACT.displayPhone}</small>
            </span>
          </a>
        </div>
      </div>
      <div className="container copyright">
        <span>© 2026 ASSEM Coaching. جميع الحقوق محفوظة.</span>
        <span>DISCIPLINE · STRENGTH · PERFORMANCE</span>
      </div>
    </footer>
  );
}

function FloatingWhatsapp() {
  return (
    <a
      className="floating-whatsapp"
      href={generalWhatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="تواصل مع المدرب على واتساب"
    >
      <WhatsAppIcon size={27} />
    </a>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    return localStorage.getItem("asem-language") === "en" ? "en" : "ar";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    localStorage.setItem("asem-language", language);
  }, [language]);

  useLayoutEffect(() => {
    const translations: Record<string, string> = {
      الرئيسية: "Home",
      الباقات: "Packages",
      "الأسئلة الشائعة": "FAQ",
      "احجز برنامجك الآن": "Book your program",
      "تدريب أونلاين لمدة 3 شهور": "3-month online coaching",
      "جسمك اللي بتتمناه": "The body you've always wanted",
      "يبدأ بخطة صح.": "starts with the right plan.",
      "سواء هدفك تخسيس، تضخيم، أو تحسين لياقتك العامة، اختار برنامجك مع ASSEM Coaching وابدأ خطة أكل وتمرين مناسبة لهدفك وإمكانياتك لمدة 3 شهور.":
        "Whether your goal is fat loss, muscle building, or better general fitness, choose your ASSEM Coaching program and start a three-month nutrition and training plan suited to your goal and abilities.",
      "برامج تخسيس وتضخيم ولياقة عامة.": "Fat loss, muscle building, and general fitness programs.",
      "خطط غذائية وتمرينية حسب الباقة.": "Nutrition and training plans based on your package.",
      "متابعة وشرح وتواصل عبر واتساب.": "Guidance, follow-up, and communication via WhatsApp.",
      "اختار باقتك الآن": "Choose your package",
      "تعرّف على طريقة الاشتراك": "How to subscribe",
      "جميع البرامج لمدة 3 شهور — الاشتراك والتواصل عبر واتساب.":
        "All programs run for 3 months — booking and communication via WhatsApp.",
      "أهداف التدريب": "Training goals",
      "هدفك إيه؟ خلينا نبدأ منه.": "What is your goal? Let's start there.",
      "كل جسم له هدف مختلف، وعشان كده برامج ASSEM Coaching بتغطي 3 أهداف أساسية تساعدك تختار الاتجاه المناسب ليك.":
        "Every body has a different goal. ASSEM Coaching covers three core goals to help you choose the right direction.",
      التخسيس: "Fat Loss",
      التضخيم: "Muscle Building",
      "اللياقة العامة": "General Fitness",
      "اشتغل على تقليل الدهون وتحسين شكل جسمك من خلال خطة أكل وتمرين.":
        "Work on reducing body fat and improving your physique.",
      "اتبع خطة تمرين ونظام غذائي يساعدوك على العمل نحو زيادة الكتلة العضلية.":
        "Work toward increasing muscle mass and strength.",
      "طوّر لياقتك البدنية وحسّن مستوى نشاطك وأداءك في التمرين.":
        "Improve your fitness, activity level, and training performance.",
      "اعرف أكثر": "Learn more",
      "هدفك التدريبي": "Your training goal",
      "Fat Loss — التخسيس": "Fat Loss",
      "Muscle Building — التضخيم": "Muscle Building",
      "General Fitness — اللياقة العامة": "General Fitness",
      "التخسيس هو العمل على تقليل نسبة الدهون في الجسم وتحسين تركيبته، مع الحفاظ قدر الإمكان على الكتلة العضلية. يناسب الأشخاص اللي هدفهم تقليل الدهون وتحسين شكل الجسم.":
        "Fat loss means reducing body-fat percentage and improving body composition while preserving as much muscle mass as possible. It suits people who want to reduce fat and improve their physique.",
      "التضخيم هو العمل على زيادة الكتلة العضلية وحجم العضلات بشكل تدريجي. يناسب الأشخاص اللي هدفهم بناء عضلات أكثر وتطوير القوة والحجم العضلي.":
        "Muscle building means gradually increasing muscle mass and size. It suits people who want to build more muscle and develop strength and muscular size.",
      "اللياقة العامة هي تحسين مستوى القدرات البدنية المختلفة مثل القوة والتحمل والمرونة والقدرة على الحركة. تناسب الأشخاص اللي هدفهم الحفاظ على نشاطهم البدني وتحسين مستوى لياقتهم بشكل عام.":
        "General fitness means improving physical abilities such as strength, endurance, flexibility, and mobility. It suits people who want to stay active and improve overall fitness.",
      "عن المدرب": "About the coach",
      "خطتك مع مدرب عنده أساس علمي.": "A plan built on a scientific foundation.",
      "في ASSEM Coaching، التدريب مش مجرد جداول أكل وتمرين؛ هو برنامج مبني على أساس علمي، مع مراعاة هدفك وإمكانياتك.":
        "At ASSEM Coaching, training is more than meal and workout schedules; it is a science-based program tailored to your goal and abilities.",
      "اختيارك للبرنامج المناسب هو أول خطوة، والفرق بين الباقات هو مستوى المتابعة والدعم اللي هتحصل عليه خلال رحلتك.":
        "Choosing the right program is the first step. Packages differ by the level of support and follow-up you receive.",
      "طريقة الاشتراك": "How it works",
      "ابدأ برنامجك في 3 خطوات بسيطة.": "Start your program in 3 simple steps.",
      "من اختيار الباقة لحد استلام برنامجك، كل التواصل والمتابعة بيتموا من خلال واتساب.":
        "From choosing your package to receiving your program, all communication happens through WhatsApp.",
      "اختار الباقة المناسبة ليك": "Choose the right package",
      "اختار باقتك": "Choose your package",
      "حدد مستوى المتابعة اللي يناسب احتياجاتك وميزانيتك.":
        "Select the support level that suits your needs and budget.",
      "تواصل عبر واتساب": "Connect on WhatsApp",
      "تواصل واتساب": "Use WhatsApp",
      "اضغط على زر الباقة وابعت رسالة الحجز الجاهزة للمدرب.":
        "Tap the package button and send the ready booking message.",
      "ابدأ برنامجك لمدة 3 شهور": "Start your 3-month program",
      "ابدا برنامجك": "Start your program",
      "استلم تفاصيل برنامجك والشرح الخاص بيه عبر واتساب، حسب الباقة المختارة.":
        "Receive your program details and guidance on WhatsApp based on your package.",
      "تجارب حقيقية فقط": "Real experiences only",
      "آراء عملائنا": "What our clients say",
      "هذا القسم مخصص لإضافة آراء ونتائج عملائنا الحقيقية عند توفرها.":
        "This section is reserved for real client feedback and results when they become available.",
      قبل: "Before",
      بعد: "After",
      "اسم العميل": "Client name",
      النتيجة: "Result",
      "[سيتم إضافة رأي عميل حقيقي هنا]": "[A real client review will be added here]",
      "الأكثر طلباً": "Most Popular",
      "الباقات والأسعار": "Packages & pricing",
      "اختار مستوى المتابعة المناسب ليك.": "Choose the support level that suits you.",
      "3 باقات مختلفة، كل واحدة بتقدم مستوى مختلف من الدعم والمتابعة. اختار اللي يناسب احتياجاتك وابدأ برنامجك لمدة 3 شهور.":
        "Three packages with different levels of support. Choose what suits your needs and start your three-month program.",
      "جميع الأسعار لمدة 3 شهور — الدفع بالجنيه المصري أو ما يعادله بالدولار الأمريكي.":
        "All prices cover 3 months — pay in EGP or USD.",
      "ابدأ بخطتك وتدرّب بنفسك.": "Start with your plan and train independently.",
      "اتطور مع متابعة منتظمة من المدرب.": "Progress with regular coach follow-up.",
      "متابعة شخصية ودعم يومي من المدرب.": "Personal follow-up and daily coach support.",
      "خطة أكل وتمرين تفصيلية لهدفك": "A detailed nutrition and training plan for your goal",
      "بدائل وجبات تناسب يومك بسهولة": "Meal alternatives that fit your day easily",
      "متابعة وتحديث كل أسبوعين كاملين": "Full follow-up and update every two weeks",
      "ملف PDF جاهز ومرتب دايماً": "A ready, organized PDF file, always",
      "كل مميزات BASIC وأقوى": "All BASIC features — and stronger",
      "متابعة أسبوعية تضمن استمرار حماسك": "Weekly follow-up to keep your motivation going",
      "تحديث خطتك وتقييم أدائك باستمرار": "Continuous plan updates and performance evaluation",
      "دعم واتساب خلال أوقات العمل": "WhatsApp support during working hours",
      "كل مميزات Plus وأعلى مستوى": "All Plus features at the highest level",
      "متابعة ٣ مرات أسبوعياً ومراجعة": "Follow-up 3 times a week, with review",
      "تظبيط تكنيك التمرين بالفيديو مباشرة": "Exercise technique correction directly by video",
      "مكالمة أونلاين وتقرير شهري شامل": "An online call and a comprehensive monthly report",
      "مناسبة ليك لو تقدر تلتزم بالبرنامج بنفسك ومش محتاج متابعة مستمرة.":
        "Suitable if you can follow the program independently without ongoing support.",
      "مناسبة ليك لو محتاج متابعة أسبوعية وتعديل خطتك حسب تطورك.":
        "Suitable if you need weekly follow-up and plan adjustments as you progress.",
      "مناسبة ليك لو عايز أعلى مستوى من المتابعة والدعم الشخصي.":
        "Suitable if you want the highest level of personal follow-up and support.",
      "لمدة 3 شهور": "For 3 months",
      "اشترك في باقة BASIC": "Book the BASIC package",
      "اشترك في باقة Plus": "Book the Plus package",
      "اشترك في باقة VIP": "Book the VIP package",
      "عندك سؤال قبل ما تبدأ؟": "Have a question before you start?",
      "جمعنالك أهم الأسئلة اللي ممكن تحتاج تعرف إجابتها قبل اختيار باقتك.":
        "Here are the key questions you may have before choosing your package.",
      "عرض الأسئلة": "Show questions",
      "إخفاء الأسئلة": "Hide questions",
      "مدة الاشتراك كام؟": "How long is the subscription?",
      "جميع الباقات مدتها 3 شهور، والأسعار المعروضة هي إجمالي سعر الفترة كاملة.":
        "All packages last 3 months, and the listed price is the total for the full period.",
      "هل المتابعة والشرح بيكونوا من خلال الموقع؟":
        "Does guidance and follow-up happen through the website?",
      "لا، الموقع مخصص لعرض البرامج واختيار الباقة. شرح البرنامج والتواصل والمتابعة بالكامل بيتموا عبر واتساب.":
        "No. The website presents the programs and packages. All guidance, communication, and follow-up happen through WhatsApp.",
      "إيه الفرق بين الباقات الثلاث؟": "What is the difference between the three packages?",
      "BASIC: خطة أكل وتمرين تفصيلية لهدفك، بدائل وجبات تناسب يومك، متابعة وتحديث كل أسبوعين، وملف PDF جاهز ومرتب.":
        "BASIC: a detailed nutrition and training plan for your goal, meal alternatives that fit your day, follow-up and update every two weeks, and a ready, organized PDF file.",
      "Plus: كل مميزات BASIC وأقوى، متابعة أسبوعية، تحديث خطتك وتقييم أدائك باستمرار، ودعم واتساب خلال أوقات العمل.":
        "Plus: all BASIC features — and stronger, weekly follow-up, continuous plan updates and performance evaluation, and WhatsApp support during working hours.",
      "VIP: كل مميزات Plus وأعلى مستوى، متابعة ٣ مرات أسبوعياً ومراجعة، تظبيط تكنيك التمرين بالفيديو مباشرة، ومكالمة أونلاين وتقرير شهري شامل.":
        "VIP: all Plus features at the highest level, follow-up 3 times a week with review, exercise technique correction directly by video, and an online call with a comprehensive monthly report.",
      "هل لازم أكون مشترك في جيم؟": "Do I need a gym membership?",
      "لا، مش لازم تكون مشترك في جيم. مكان وطبيعة التمرين بيتم تحديدهم مع المدرب حسب هدفك وإمكانياتك.":
        "No, you do not need a gym membership. The training location and format are decided with the coach based on your goal and abilities.",
      "هل النظام الغذائي ثابت لكل المتدربين؟": "Is the nutrition plan the same for everyone?",
      "لا، النظام الغذائي مش ثابت لكل المتدربين. باقة BASIC تشمل نظام الأكل الموجود ضمن البرنامج، وفي باقتي Plus وVIP بيكون النظام الغذائي مرن حسب ميزانيتك ووقتك.":
        "No, the nutrition plan is not the same for everyone. BASIC includes the nutrition plan provided with the program, while Plus and VIP provide a flexible nutrition plan based on your budget and schedule.",
      "هل أقدر أشترك من خارج مصر؟": "Can I subscribe from outside Egypt?",
      "نعم، الأسعار متاحة بالجنيه المصري أو ما يعادله بالدولار الأمريكي.":
        "Yes. Prices are available in Egyptian pounds and US dollars.",
      "إزاي أبدأ الاشتراك؟": "How do I subscribe?",
      "اختار الباقة المناسبة ليك واضغط على زر الاشتراك، هتفتح محادثة واتساب برسالة جاهزة للمدرب، وتقدر تكمل إجراءات الحجز من خلالها.":
        "Choose your package and tap subscribe. WhatsApp will open with a ready message so you can complete your booking.",
      "هل باقة BASIC فيها متابعة؟": "Does the BASIC package include follow-up?",
      "أيوه، باقة BASIC فيها متابعة وتحديث كل أسبوعين كاملين، ضمن خطة الأكل والتمرين وملف PDF الجاهز.":
        "Yes. BASIC includes follow-up and a full update every two weeks, as part of your nutrition and training plan and the ready PDF file.",
      "جاهز تبدأ رحلتك؟": "Ready to start your journey?",
      "اختار باقتك وخد أول خطوة نحو هدفك.": "Choose your package and take the first step.",
      "سواء هدفك تخسيس أو تضخيم أو لياقة عامة، اختار مستوى المتابعة المناسب ليك وابدأ برنامجك لمدة 3 شهور.":
        "Whether your goal is fat loss, muscle building, or general fitness, choose the right support level and start your three-month program.",
      "ابدأ الآن": "Start now",
      "تواصل مع المدرب على واتساب": "Contact the coach on WhatsApp",
      "شرح البرامج والتواصل والحجز عبر واتساب.":
        "Program guidance, communication, and booking via WhatsApp.",
      "كل شيء عبر واتساب": "Everything on WhatsApp",
      "الموقع مخصص للتعرف على البرامج واختيار الباقة وإرسال طلب الحجز. شرح البرنامج والمتابعة والتواصل مع المدرب بيتموا عبر واتساب.":
        "Use the website to explore programs, choose a package, and send a booking request. Guidance and communication happen through WhatsApp.",
      "روابط سريعة": "Quick links",
      "تواصل معنا": "Contact us",
      "برامج تخسيس وتضخيم ولياقة عامة، مع مستويات مختلفة من التدريب والمتابعة لمدة 3 شهور.":
        "Fat loss, muscle building, and general fitness programs with different support levels for 3 months.",
      "© 2026 ASSEM Coaching. جميع الحقوق محفوظة.": "© 2026 ASSEM Coaching. All rights reserved.",
      "ASSEM Coaching - الرئيسية": "ASSEM Coaching - Home",
      "التنقل الرئيسي": "Main navigation",
      "فتح القائمة": "Open menu",
      "إغلاق القائمة": "Close menu",
      "التنقل للهاتف": "Mobile navigation",
      "اعرف أكثر عن التخسيس": "Learn more about Fat Loss",
      "اعرف أكثر عن التضخيم": "Learn more about Muscle Building",
      "اعرف أكثر عن اللياقة العامة": "Learn more about General Fitness",
      "تمرين التخسيس": "Fat Loss training",
      "تمرين التضخيم": "Muscle Building training",
      "تمرين اللياقة العامة": "General Fitness training",
      "إغلاق النافذة": "Close dialog",
      "الكابتن عاصم في صالة التدريب": "Coach Assem in the gym",
      "الكابتن عاصم أثناء التدريب": "Coach Assem training",
      "الكابتن عاصم في الجيم": "Coach Assem at the gym",
      "اختيار العملة": "Choose currency",
      "صورة قبل وبعد": "Before and after image placeholder",
      "تقييم سيتم إضافته لاحقًا": "Rating to be added later",
      "اختيار رأي العميل": "Choose a client review",
      "عرض الرأي 1": "Show review 1",
      "عرض الرأي 2": "Show review 2",
      "عرض الرأي 3": "Show review 3",
      "تواصل عبر واتساب": "Contact via WhatsApp",
      "تواصل مع المدرب على واتساب": "Contact the coach on WhatsApp",
    };
    const dictionary =
      language === "en"
        ? translations
        : Object.fromEntries(
            Object.entries(translations).map(([arabic, english]) => [english, arabic]),
          );
    const translateTree = (root: Node) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        const value = node.textContent ?? "";
        const trimmed = value.trim();
        if (dictionary[trimmed]) {
          node.textContent = value.replace(trimmed, dictionary[trimmed]);
        }
        node = walker.nextNode();
      }
      const elements =
        root instanceof Element
          ? [root, ...Array.from(root.querySelectorAll<HTMLElement>("[aria-label], [alt]"))]
          : [];
      elements.forEach((element) => {
        ["aria-label", "alt"].forEach((attribute) => {
          const value = element.getAttribute(attribute);
          if (value && dictionary[value]) element.setAttribute(attribute, dictionary[value]);
        });
      });
    };
    translateTree(document.body);
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "characterData") {
          const node = mutation.target;
          const value = node.textContent ?? "";
          const trimmed = value.trim();
          if (dictionary[trimmed]) node.textContent = value.replace(trimmed, dictionary[trimmed]);
        } else if (mutation.type === "attributes") {
          translateTree(mutation.target);
        } else {
          mutation.addedNodes.forEach(translateTree);
        }
      });
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["aria-label", "alt"],
      childList: true,
      characterData: true,
      subtree: true,
    });
    return () => observer.disconnect();
  }, [language]);

  useEffect(() => {
    const items = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section-heading, .goal-card, .about-copy, .coach-collage, .step, .testimonial-card, .pricing-card, .faq-heading-wrap, .accordion, .final-content, .footer-grid > div",
      ),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    items.forEach((item, index) => {
      item.classList.add("reveal-item");
      item.style.setProperty("--reveal-delay", `${Math.min(index % 3, 2) * 70}ms`);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header
        language={language}
        onToggleLanguage={() => setLanguage(language === "ar" ? "en" : "ar")}
      />
      <main>
        <Hero language={language} />
        <Goals />
        <About />
        <HowItWorks />
        <Testimonials language={language} />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <CompactWhatsappPanel />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}
