import type { Metadata } from "next";
import Link from "next/link";

/**
 * Healthcare industry page for InversEra.
 *
 * Implementation notes:
 * - Server Component: no client-side JavaScript, hooks, or runtime animation.
 * - No remote images or icon packages, keeping the page lightweight.
 * - Replace the contact href or organization details if your site uses a
 *   different contact route.
 */

const siteUrl = "https://inversera.com";
const pageUrl = `${siteUrl}/industries/healthcare/`;

export const metadata: Metadata = {
  title: "Healthcare Technology & AI-Powered Clinical Intelligence | InversEra",
  description:
    "InversEra helps healthcare organizations connect clinical data, diagnostics, lifestyle insights and AI-powered analytics to support earlier risk detection and better-informed care.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    url: pageUrl,
    siteName: "InversEra",
    title:
      "Healthcare Technology & AI-Powered Clinical Intelligence | InversEra",
    description:
      "Build connected, data-driven healthcare experiences with clinical data integration, predictive analytics, responsible AI and digital health engineering.",
    images: [
      {
        url: `${siteUrl}/og/healthcare.jpg`,
        width: 1200,
        height: 630,
        alt: "InversEra healthcare technology and clinical intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Healthcare Technology & AI-Powered Clinical Intelligence | InversEra",
    description:
      "Connected clinical data, responsible AI and predictive analytics for modern healthcare.",
    images: [`${siteUrl}/og/healthcare.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const capabilities = [
  {
    number: "01",
    title: "Clinical data interoperability",
    description:
      "Bring together information from EHR and EMR platforms, laboratory systems, imaging workflows, clinical devices and patient-reported data. Use standards-led integration to reduce silos and create a more complete longitudinal view of care.",
    tags: ["HL7 FHIR", "DICOM", "SMART on FHIR", "Interoperability"],
  },
  {
    number: "02",
    title: "AI-assisted risk stratification",
    description:
      "Analyze relevant diagnoses, medical history, observations, laboratory trends and validated risk factors to help care teams identify patients who may need closer review. Models are designed to support—not replace—clinical judgement.",
    tags: [
      "Predictive analytics",
      "Clinical decision support",
      "Explainable AI",
    ],
  },
  {
    number: "03",
    title: "Lifestyle and remote patient monitoring",
    description:
      "Combine appropriate patient-reported information with signals from wearables and connected devices, such as activity, sleep, heart rate, blood pressure and glucose readings, where clinically suitable and consented to.",
    tags: ["RPM", "Wearables", "IoMT", "Patient-generated data"],
  },
  {
    number: "04",
    title: "Diagnostic and imaging intelligence",
    description:
      "Build data pipelines and workflow applications around laboratory results, pathology, radiology and medical imaging. Explore computer-vision and AI-assisted image analysis for carefully defined, clinically validated use cases.",
    tags: ["PACS", "RIS", "DICOM", "Medical imaging AI"],
  },
  {
    number: "05",
    title: "Population health and care management",
    description:
      "Turn aggregated, appropriately governed data into cohort insights, care-gap identification, outreach prioritization and service-line performance views—helping organizations plan interventions and evaluate outcomes.",
    tags: ["Population health", "Care pathways", "Real-world data"],
  },
  {
    number: "06",
    title: "Secure digital health platforms",
    description:
      "Engineer patient portals, clinician workspaces, virtual-care journeys and healthcare data products with privacy, access control, auditability and operational resilience built into the architecture.",
    tags: ["Telehealth", "Cloud platforms", "Zero-trust security"],
  },
];

const dataSignals = [
  {
    title: "Clinical history",
    detail:
      "Diagnoses, medications, allergies, family history and prior encounters.",
  },
  {
    title: "Diagnostics",
    detail:
      "Laboratory values, pathology findings, radiology reports and trends over time.",
  },
  {
    title: "Vitals and observations",
    detail:
      "Blood pressure, pulse, temperature, oxygen saturation, BMI and other relevant observations.",
  },
  {
    title: "Lifestyle context",
    detail:
      "Activity, sleep, nutrition, tobacco or alcohol use, stress and patient-reported habits.",
  },
  {
    title: "Connected devices",
    detail:
      "Clinically appropriate readings from wearables, home monitoring devices and medical IoT.",
  },
  {
    title: "Care journey",
    detail:
      "Appointments, adherence signals, follow-ups, interventions and patient-reported outcomes.",
  },
];

const technology = [
  {
    category: "AI and advanced analytics",
    items:
      "Machine learning, time-series modelling, NLP, generative AI with retrieval-augmented generation (RAG), explainability and model monitoring.",
  },
  {
    category: "Healthcare data standards",
    items:
      "HL7 FHIR, HL7 v2, DICOM, terminology services and standards-based APIs for connected clinical workflows.",
  },
  {
    category: "Imaging and diagnostics",
    items:
      "PACS/RIS integration, medical-image pipelines, computer vision and AI-assisted analysis for validated workflows.",
  },
  {
    category: "Remote and connected care",
    items:
      "Remote patient monitoring, wearable integrations, Internet of Medical Things (IoMT) and device-data ingestion.",
  },
  {
    category: "Cloud and data platforms",
    items:
      "Secure cloud architecture, lakehouse patterns, streaming pipelines, governed data products and interoperable services.",
  },
  {
    category: "Trust and governance",
    items:
      "Privacy-by-design, encryption, role-based access, audit trails, consent management, human oversight and lifecycle monitoring.",
  },
];

const deliverySteps = [
  {
    step: "01",
    title: "Discover the clinical problem",
    description:
      "Work with healthcare domain specialists and stakeholders to define the care setting, intended users, target population, workflow and measurable outcomes.",
  },
  {
    step: "02",
    title: "Connect and govern the data",
    description:
      "Map available data sources, assess quality and representativeness, establish consent and access controls, and build interoperable pipelines.",
  },
  {
    step: "03",
    title: "Develop and validate the solution",
    description:
      "Select appropriate analytical methods, test for bias and performance across relevant cohorts, and validate the workflow with qualified clinical experts.",
  },
  {
    step: "04",
    title: "Deploy with human oversight",
    description:
      "Integrate insights into the care workflow with clear explanations, escalation paths, auditability and clinician review.",
  },
  {
    step: "05",
    title: "Monitor and improve",
    description:
      "Track model drift, data quality, safety signals, usability and real-world outcomes. Reassess models and workflows as evidence and requirements evolve.",
  },
];

const faqs = [
  {
    question: "Can InversEra build systems that predict illness?",
    answer:
      "InversEra can engineer data platforms and AI-enabled clinical decision-support workflows that estimate risk or flag patterns for qualified healthcare professionals to review. Whether a specific prediction is clinically appropriate depends on the use case, evidence, data quality, validation and applicable regulatory requirements. The system should not be presented as an autonomous diagnosis or a substitute for a clinician.",
  },
  {
    question: "What data can be used for healthcare risk analytics?",
    answer:
      "Depending on the purpose, permissions and clinical suitability, a solution may use diagnoses, medical history, laboratory results, vital signs, imaging or pathology information, medication history, patient-reported outcomes, lifestyle information and readings from connected devices. Data minimization, consent, provenance and quality checks are essential.",
  },
  {
    question: "Do you integrate with existing hospital systems?",
    answer:
      "Solutions can be designed to integrate with existing EHR or EMR platforms, laboratory information systems, PACS/RIS, medical devices and patient applications. Integration options depend on vendor capabilities, available interfaces, data agreements and the standards supported by each system.",
  },
  {
    question: "How do you keep AI recommendations safe and explainable?",
    answer:
      "We advocate a human-in-the-loop approach with clinically defined intended use, documented validation, explainability appropriate to the use case, subgroup performance checks, audit trails, monitoring and clear escalation paths. Clinical governance and regulatory review should be part of the delivery plan from the start.",
  },
  {
    question: "Do you provide medical devices or clinical diagnosis?",
    answer:
      "InversEra is positioned here as a technology and engineering partner, not a healthcare provider. Any software intended for a regulated medical purpose must be assessed against the applicable requirements in the markets where it will be used. Diagnosis and treatment decisions remain with qualified healthcare professionals.",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path
        d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  light?: boolean;
}) {
  return (
    <div className="section-heading">
      <p className={`eyebrow ${light ? "eyebrow--light" : "eyebrow--accent"}`}>
        {eyebrow}
      </p>
      <h2 className="heading-2">{title}</h2>
      <p className="section-intro">{description}</p>
    </div>
  );
}

export default function HealthcareIndustryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Healthcare Technology & AI-Powered Clinical Intelligence",
        description:
          "Healthcare technology, clinical data integration and responsible AI engineering services from InversEra.",
        isPartOf: {
          "@type": "WebSite",
          "@id": `${siteUrl}/#website`,
          name: "InversEra",
          url: `${siteUrl}/`,
        },
        about: {
          "@type": "Thing",
          name: "Healthcare technology and digital health",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Industries",
            item: `${siteUrl}/industries/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Healthcare",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: "Healthcare technology and AI engineering",
        serviceType:
          "Healthcare data engineering, interoperability, predictive analytics and digital health software development",
        provider: {
          "@type": "Organization",
          name: "InversEra",
          url: siteUrl,
        },
        areaServed: "Worldwide",
        url: pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main>
        {/* Hero */}
        <section className="home-section section--tint overflow-hidden">
          <div className="home-section__inner">
            <div className="home-split home-split--hero !py-16 md:!py-24">
              <div className="home-split__content">
                <p className="eyebrow eyebrow--accent">
                  INDUSTRY · HEALTHCARE &amp; LIFE SCIENCES
                </p>
                <h1 className="heading-1 !max-w-[13ch]">
                  Turning healthcare data into{" "}
                  <span className="text-accent">earlier insight</span>
                </h1>
                <p className="lead mt-6">
                  Better-connected data. More informed care. InversEra helps
                  healthcare organizations build intelligent digital platforms
                  that bring clinical information, diagnostics, lifestyle
                  context and connected-device signals together.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-text-muted)]">
                  In collaboration with healthcare domain specialists, we
                  engineer data-driven tools that can help care teams identify
                  risk patterns, prioritize review and make better-informed
                  decisions—while keeping clinicians in control.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/contact-us/"
                    className="btn btn-primary btn--large"
                  >
                    Discuss a healthcare project <ArrowIcon />
                  </Link>
                  <Link
                    href="#capabilities"
                    className="btn btn-secondary btn--large"
                  >
                    Explore capabilities
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Clinical data", "Responsible AI", "Connected care"].map(
                    (item) => (
                      <span className="pill" key={item}>
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="home-split__visual">
                <div className="relative mx-auto max-w-xl rounded-[1.75rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_24px_70px_rgba(11,46,99,0.12)] sm:p-7">
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-teal-dark)]">
                        Connected care intelligence
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-[var(--color-navy)]">
                        A more complete patient picture
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--color-cyan)] px-3 py-1 text-xs font-bold text-[var(--color-navy)]">
                      Illustrative
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-5 sm:grid-cols-3">
                    {[
                      ["01", "Clinical records"],
                      ["02", "Diagnostics"],
                      ["03", "Vitals"],
                      ["04", "Lifestyle"],
                      ["05", "Wearables"],
                      ["06", "Care journey"],
                    ].map(([number, label]) => (
                      <div
                        key={number}
                        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3"
                      >
                        <span className="text-xs font-extrabold text-[var(--color-teal-dark)]">
                          {number}
                        </span>
                        <p className="mb-0 mt-2 text-sm font-bold leading-snug text-[var(--color-navy)]">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[var(--color-navy-deep)] p-5 text-white">
                    <div className="flex items-center justify-between gap-3">
                      <p className="mb-0 text-sm font-bold">
                        Data → insight → clinician review
                      </p>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#26c5d0]" />
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                      <div className="rounded-lg bg-white/10 p-3">
                        <span className="block text-lg">01</span>
                        <span className="text-white/75">Integrate</span>
                      </div>
                      <div className="rounded-lg bg-white/10 p-3">
                        <span className="block text-lg">02</span>
                        <span className="text-white/75">Analyze</span>
                      </div>
                      <div className="rounded-lg bg-white/10 p-3">
                        <span className="block text-lg">03</span>
                        <span className="text-white/75">Review</span>
                      </div>
                    </div>
                    <p className="mb-0 mt-4 text-xs leading-5 text-white/70">
                      Conceptual workflow only. No patient data or clinical
                      prediction is represented in this illustration.
                    </p>
                  </div>
                </div>
                <p className="small-copy mx-auto mt-4 max-w-xl text-center">
                  Technology designed around clinical workflows—not the other
                  way around.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Positioning */}
        <section className="section">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="eyebrow eyebrow--accent">THE OPPORTUNITY</p>
                <h2 className="heading-2">
                  From fragmented records to a connected view of health
                </h2>
              </div>
              <div className="space-y-4 text-[var(--color-text-muted)]">
                <p>
                  A patient&apos;s health story is distributed across
                  consultations, diagnoses, lab reports, scans, prescriptions,
                  home measurements and everyday habits. When these signals
                  remain disconnected, important context can be difficult to see
                  across the care journey.
                </p>
                <p>
                  InversEra brings software engineering, data platforms and AI
                  together with healthcare domain expertise. We help teams
                  organize relevant information and develop analytical workflows
                  that surface meaningful patterns for professional review.
                </p>
                <p className="mb-0 font-semibold text-[var(--color-navy)]">
                  The goal is not to replace the doctor. It is to give the
                  doctor a clearer, more timely and more explainable view of the
                  information that matters.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Signals */}
        <section className="section section--tint">
          <div className="container">
            <SectionHeading
              eyebrow="A HOLISTIC DATA FOUNDATION"
              title="Health is more than a single test result"
              description="With appropriate consent, governance and clinical relevance, multiple data types can contribute to a more complete picture. The exact inputs depend on the intended use case and the quality of available data."
            />
            <div className="card-grid">
              {dataSignals.map((signal, index) => (
                <article className="card card--plain" key={signal.title}>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-cyan)] text-sm font-extrabold text-[var(--color-teal-dark)]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="heading-3">{signal.title}</h3>
                  <p className="small-copy">{signal.detail}</p>
                </article>
              ))}
            </div>
            <p className="small-copy mt-6 max-w-4xl">
              Sensitive information such as genetic, behavioral or precise
              location data should only be considered where necessary, lawful,
              consented to and supported by an appropriate clinical rationale.
            </p>
          </div>
        </section>

        {/* Capabilities */}
        <section className="section" id="capabilities">
          <div className="container">
            <SectionHeading
              eyebrow="WHAT WE BUILD"
              title="Healthcare technology across the care continuum"
              description="From foundational interoperability to advanced analytics, we build the digital capabilities that help healthcare providers, health-tech innovators and care networks modernize their services."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {capabilities.map((capability) => (
                <article
                  className="card card--interactive"
                  key={capability.number}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-sm font-extrabold tracking-widest text-[var(--color-teal-dark)]">
                      {capability.number}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[var(--color-teal)]" />
                  </div>
                  <h3 className="heading-3 mt-4">{capability.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-text-muted)]">
                    {capability.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {capability.tags.map((tag) => (
                      <span className="pill" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Predictive intelligence */}
        <section className="section section--navy">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="eyebrow eyebrow--light">
                  PREDICTIVE &amp; PREVENTIVE HEALTH
                </p>
                <h2 className="heading-2">
                  Identify patterns earlier. Support more informed decisions.
                </h2>
                <p className="section-intro">
                  Carefully designed analytics can help clinicians spot
                  meaningful changes across time—not just isolated values.
                </p>
                <p className="mt-5 text-sm leading-7 text-white/75">
                  For a defined clinical use case, models may combine relevant
                  diagnoses, observations, diagnostic trends, medications and
                  lifestyle context to estimate risk or flag a change that
                  merits review. Outputs need clinical validation, clear
                  limitations and a human decision-maker.
                </p>
                <Link
                  href="/contact-us/"
                  className="btn btn-accent btn--large mt-5"
                >
                  Explore a use case <ArrowIcon />
                </Link>
              </div>
              <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-5 sm:p-7">
                <p className="eyebrow eyebrow--light">
                  EXAMPLE ANALYTICAL FLOW
                </p>
                <div className="space-y-3">
                  {[
                    [
                      "01",
                      "Collect relevant signals",
                      "Clinical history · diagnostics · observations · lifestyle",
                    ],
                    [
                      "02",
                      "Assess data quality",
                      "Completeness · consistency · provenance · recency",
                    ],
                    [
                      "03",
                      "Analyze within a validated scope",
                      "Risk model · trend detection · explainable factors",
                    ],
                    [
                      "04",
                      "Present for professional review",
                      "Context · confidence · limitations · next-step prompts",
                    ],
                  ].map(([number, title, detail]) => (
                    <div
                      className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4"
                      key={number}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#26c5d0] text-sm font-extrabold text-[var(--color-navy-deep)]">
                        {number}
                      </span>
                      <div>
                        <h3 className="mb-1 text-base font-bold text-white">
                          {title}
                        </h3>
                        <p className="mb-0 text-sm leading-6 text-white/70">
                          {detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mb-0 mt-4 text-xs leading-5 text-white/60">
                  Illustrative architecture, not a diagnostic protocol or
                  validated clinical model.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technology */}
        <section className="section section--tint">
          <div className="container">
            <SectionHeading
              eyebrow="MODERN HEALTHCARE TECHNOLOGY"
              title="Built with the tools and standards shaping digital health"
              description="We select technology according to the clinical workflow, integration environment, risk profile and regulatory context—not because a tool is fashionable."
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {technology.map((item) => (
                <article className="card" key={item.category}>
                  <h3 className="heading-3">{item.category}</h3>
                  <p className="small-copy">{item.items}</p>
                </article>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-[var(--color-border)] bg-white p-5 sm:p-7">
              <h3 className="heading-3">Technology ecosystem examples</h3>
              <p className="small-copy mt-2">
                Depending on project requirements, the ecosystem may include
                FHIR-based APIs and SMART on FHIR apps; DICOM-compatible imaging
                workflows; cloud data platforms; Python-based analytics and ML
                frameworks; NLP and RAG for governed knowledge retrieval; and
                integrations with ECG, pulse oximeters, blood-pressure monitors,
                continuous glucose monitors and other connected medical devices.
              </p>
              <p className="small-copy mb-0">
                Specific vendors, devices and AI models are selected only after
                technical, clinical, security and regulatory assessment. Listing
                a technology here does not imply certification, endorsement or
                an existing integration.
              </p>
            </div>
          </div>
        </section>

        {/* Specialist partnership */}
        <section className="section">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div>
                <p className="eyebrow eyebrow--accent">
                  CLINICAL DOMAIN COLLABORATION
                </p>
                <h2 className="heading-2">
                  Engineering expertise, grounded in healthcare knowledge
                </h2>
                <p className="section-intro">
                  Healthcare technology must reflect the realities of clinical
                  practice. Our approach brings software and data engineering
                  together with specialist healthcare domain knowledge.
                </p>
              </div>
              <div className="rounded-3xl bg-[var(--color-surface-blue)] p-6 sm:p-8">
                <h3 className="heading-3">A collaborative model</h3>
                <ul className="check-list mt-5">
                  <li>
                    Domain specialists help frame the clinical problem and
                    intended use.
                  </li>
                  <li>
                    Clinicians review workflows, interpretation and appropriate
                    escalation paths.
                  </li>
                  <li>
                    Data and engineering teams build secure, maintainable
                    systems and integrations.
                  </li>
                  <li>
                    Validation teams assess performance, limitations and
                    usability before operational adoption.
                  </li>
                  <li>
                    Governance owners oversee privacy, safety, compliance and
                    ongoing monitoring.
                  </li>
                </ul>
                <p className="small-copy mb-0 mt-5">
                  Clinical collaborators and responsibilities are defined for
                  each engagement. InversEra does not imply that every project
                  has the same clinical team or approvals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Delivery approach */}
        <section className="section section--tint">
          <div className="container">
            <SectionHeading
              eyebrow="HOW WE WORK"
              title="A responsible path from idea to clinical workflow"
              description="We start with the intended clinical purpose and work outward—through evidence, data readiness, engineering, validation and continuous oversight."
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {deliverySteps.map((item) => (
                <article className="card card--plain" key={item.step}>
                  <span className="text-sm font-extrabold tracking-widest text-[var(--color-teal-dark)]">
                    STEP {item.step}
                  </span>
                  <h3 className="heading-3 mt-3">{item.title}</h3>
                  <p className="small-copy mt-2">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="section">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow eyebrow--accent">
                  TRUST, SAFETY &amp; GOVERNANCE
                </p>
                <h2 className="heading-2">
                  Responsible innovation is part of the architecture
                </h2>
              </div>
              <div>
                <p className="text-[var(--color-text-muted)]">
                  Healthcare data is sensitive, and clinical AI can influence
                  consequential decisions. Privacy, security, transparency and
                  clinical oversight must be designed into the solution from the
                  beginning.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Consent and purpose limitation",
                    "Data minimization and retention controls",
                    "Encryption and role-based access",
                    "Audit trails and provenance",
                    "Bias and subgroup performance evaluation",
                    "Model drift and quality monitoring",
                    "Human oversight and escalation",
                    "Regulatory and clinical safety assessment",
                  ].map((item) => (
                    <div
                      className="rounded-xl border border-[var(--color-border)] bg-white p-4 text-sm font-semibold text-[var(--color-navy)]"
                      key={item}
                    >
                      <span className="mr-2 text-[var(--color-teal-dark)]">
                        ✓
                      </span>
                      {item}
                    </div>
                  ))}
                </div>
                <p className="small-copy mb-0 mt-5">
                  Applicable obligations vary by jurisdiction and intended
                  purpose. Depending on the market and functionality, projects
                  may require assessment under privacy laws, health-data rules,
                  cybersecurity requirements and medical-device software
                  regulations. Compliance is assessed per project; it is not
                  implied by this page.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--tint">
          <div className="container">
            <SectionHeading
              eyebrow="FREQUENTLY ASKED QUESTIONS"
              title="Healthcare AI and data engineering, explained"
              description="A few important considerations when planning a connected-health or clinical intelligence initiative."
            />
            <div className="mx-auto max-w-4xl divide-y divide-[var(--color-border)] rounded-2xl border border-[var(--color-border)] bg-white px-5 sm:px-8">
              {faqs.map((faq) => (
                <details className="group py-5" key={faq.question}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[var(--color-navy)] marker:content-none">
                    {faq.question}
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-cyan)] text-lg text-[var(--color-navy)] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mb-0 mt-3 max-w-3xl text-sm leading-7 text-[var(--color-text-muted)]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section section--navy">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow eyebrow--light">
                BUILD THE NEXT GENERATION OF DIGITAL HEALTH
              </p>
              <h2 className="heading-2">
                Have a healthcare challenge worth solving?
              </h2>
              <p className="section-intro mx-auto">
                Let&apos;s explore how clinical expertise, connected data and
                thoughtful engineering can support your healthcare
                organization&apos;s next initiative.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact-us/" className="btn btn-accent btn--large">
                  Talk to our team <ArrowIcon />
                </Link>
                <Link
                  href="/services/"
                  className="btn btn-secondary btn--large"
                >
                  View our services
                </Link>
              </div>
            </div>
          </div>
        </section>

        <p className="container small-copy py-6">
          <strong>Important:</strong> InversEra provides technology and
          engineering services. Content on this page is for general
          informational purposes and is not medical advice, diagnosis or
          treatment. AI-generated or algorithmic outputs must be appropriately
          validated and reviewed by qualified healthcare professionals before
          being used in clinical settings.
        </p>
      </main>
    </>
  );
}
