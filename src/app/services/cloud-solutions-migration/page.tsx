import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Blocks,
  CheckCircle2,
  Cloud,
  CloudCog,
  CloudDownload,
  CloudUpload,
  Database,
  Gauge,
  GitBranch,
  Layers3,
  LockKeyhole,
  Network,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  Workflow,
  Zap,
} from "lucide-react";

export const metadata = {
  title: "Cloud Solutions & Migration Services | InversEra",
  description:
    "Accelerate digital transformation with InversEra's cloud development, cloud migration, cloud analytics, and enterprise security services. Build, migrate, and modernize your cloud environment.",
  keywords: [
    "Cloud Solutions",
    "Cloud Migration Services",
    "Cloud Development",
    "Cloud Modernization",
    "Cloud Analytics",
    "AWS Cloud Services",
    "Microsoft Cloud Solutions",
    "Cloud Security",
    "Hybrid Cloud",
    "Enterprise Cloud Migration",
  ],
  alternates: {
    canonical: "/services/cloud-solutions-migration/",
  },
  openGraph: {
    title: "Cloud Solutions & Migration Services | InversEra",
    description:
      "Accelerate your digital transformation with InversEra. From cloud strategy and migration to infrastructure optimization, build secure, scalable, and cost-efficient cloud environments.",
    url: "https://inversera.com/services/cloud-solutions-migration/",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - Cloud Solutions and Migration Services",
      },
    ],
  },
};

const whatsappNumber = "6582359088";

const whatsappMessage =
  "Hi InversEra team, I'm interested in your Cloud Solutions & Migration services. I'd like to discuss our cloud requirements, migration options, and how your team can help us. Please get in touch.";

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

const cloudCapabilities = [
  {
    number: "01",
    icon: CloudCog,
    title: "Cloud Development Services",
    subtitle: "Build cloud-ready applications from the ground up.",
    description:
      "We design and deliver dependable cloud applications tailored to your business. Whether you are developing a new cloud-native solution or moving away from legacy platforms, our engineering teams help create flexible, scalable, and reliable digital environments.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&q=85",
    points: [
      "Comprehensive advisory, development, migration, system integration, and testing",
      "Strategic platform selection across public, private, and hybrid cloud architectures",
      "Cloud application design and development",
      "Scalable and dependable application environments",
    ],
  },
  {
    number: "02",
    icon: CloudDownload,
    title: "Cloud Migration Services",
    subtitle: "Modernize infrastructure without missing a beat.",
    description:
      "Cloud migration creates opportunities for greater business speed, cost efficiency, and scalability. With experience executing infrastructure migrations across diverse environments, InversEra helps organizations modernize their technology while maintaining business continuity.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000&q=85",
    points: [
      "Purpose-built transformation: rethink architecture rather than simply replicate legacy environments",
      "Comprehensive readiness assessments and migration planning",
      "Structured migration execution and controlled cutovers",
      "Focus on scalability, uptime, automation, and business continuity",
    ],
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Cloud Analytics",
    subtitle: "Turn cloud data into trusted business intelligence.",
    description:
      "The cloud provides a strong foundation for modern data engineering through faster deployment, flexible architecture, and scalable infrastructure. InversEra supports your cloud data journey from strategy and engineering through implementation and rollout.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=85",
    points: [
      "On-premises to cloud data migrations",
      "Cloud data pipeline engineering",
      "Cloud data lakes and data warehouses",
      "Analytics dashboard and reporting migrations",
    ],
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Risk, Compliance & Information Security",
    subtitle: "Build resilience into every layer of your cloud environment.",
    description:
      "InversEra supports financial institutions and enterprises in designing resilient governance and security frameworks aligned with evolving regulatory requirements. Our approach brings together risk management, information security, and operational resilience.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1000&q=85",
    points: [
      "Risk governance, identification, assessment, and mitigation",
      "Security incident response and regulatory reporting",
      "Regulatory compliance and audit readiness",
      "Security and risk awareness training",
    ],
  },
];

const cloudBenefits = [
  {
    icon: Gauge,
    title: "Business Agility",
    description:
      "Adapt quickly to changing business requirements with flexible cloud infrastructure and responsive digital capabilities.",
  },
  {
    icon: Zap,
    title: "Operational Efficiency",
    description:
      "Optimize infrastructure utilization, streamline operations, and reduce unnecessary technology overhead.",
  },
  {
    icon: Layers3,
    title: "Scalability & Flexibility",
    description:
      "Build environments that can evolve with your workloads, customer demands, and business expansion.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability & Resilience",
    description:
      "Strengthen the reliability of your IT environment through structured architecture, security, and operational practices.",
  },
];

const migrationSteps = [
  {
    number: "01",
    title: "Discover & Assess",
    description:
      "Understand your existing infrastructure, applications, dependencies, workloads, and business priorities.",
  },
  {
    number: "02",
    title: "Architect & Plan",
    description:
      "Evaluate cloud platforms, define the target architecture, and develop a migration roadmap aligned with operational goals.",
  },
  {
    number: "03",
    title: "Migrate & Integrate",
    description:
      "Execute the migration in a controlled manner, addressing integrations, data movement, testing, and continuity requirements.",
  },
  {
    number: "04",
    title: "Optimize & Evolve",
    description:
      "Review performance, resource utilization, automation, and security to continuously improve the cloud environment.",
  },
];

const cloudTools = [
  {
    name: "Microsoft",
    slug: "microsoft",
    description: "Enterprise cloud ecosystem",
  },
  {
    name: "AWS",
    slug: "amazonaws",
    description: "Amazon Web Services",
  },
];

export default function CloudSolutionsPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* =====================================================
          HERO / OVERVIEW
      ====================================================== */}
      <section id="overview" className="relative overflow-hidden bg-[#f0f9fc]">
        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-[#0aa6b5]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#0b2e63]/5 blur-3xl" />

        <div className="home-section__inner relative">
          <div className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="eyebrow eyebrow--accent">
                CLOUD SOLUTIONS & MIGRATION
              </p>

              <h1 className="heading-1 !max-w-[750px]">
                Move to the cloud.
                <span className="text-accent">
                  {" "}
                  Move your business forward.
                </span>
              </h1>

              <p className="lead mt-6">
                Build smarter digital capabilities, modernize your
                infrastructure, and unlock the possibilities of cloud technology
                with InversEra.
              </p>

              <p className="mt-5 max-w-xl leading-8 text-[#526b8b]">
                We guide businesses as they build and roll out cloud, digital,
                and mobile capabilities that drive measurable efficiency and
                growth. From cloud application development to complex
                infrastructure migration, we help you create a more agile,
                scalable, and reliable technology environment.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn--large"
                >
                  Discuss Your Cloud Needs
                  <ArrowRight size={18} />
                </a>

                <Link
                  href="#capabilities"
                  className="btn btn-secondary btn--large"
                >
                  Explore Capabilities
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#526b8b]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Cloud-first thinking
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Business continuity
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Enterprise readiness
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[28px] shadow-2xl shadow-[#0b2e63]/15">
                <img
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=90"
                  alt="Global cloud infrastructure and connected digital technology"
                  className="h-[380px] w-full object-cover md:h-[510px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#06244b]/90 via-[#06244b]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-9">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#65e2e5]">
                    THE CLOUD ADVANTAGE
                  </p>

                  <h2 className="max-w-md text-2xl font-extrabold leading-tight text-white md:text-3xl">
                    More agility. Greater resilience. New possibilities.
                  </h2>

                  <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                    Connecting cloud infrastructure with business outcomes.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-5 hidden max-w-[225px] rounded-2xl border border-[#d7e7f0] bg-white p-5 shadow-xl md:block lg:-left-10">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff7fa] text-[#078b9b]">
                  <Cloud size={24} />
                </div>

                <p className="font-extrabold text-[#0b2e63]">
                  Ready for what's next
                </p>

                <p className="mt-1 text-xs leading-5 text-[#526b8b]">
                  Modern infrastructure. Connected data. Scalable applications.
                </p>
              </div>

              <div className="absolute -right-3 -top-5 hidden rounded-full border border-[#d7e7f0] bg-white px-5 py-3 text-sm font-bold text-[#0b2e63] shadow-lg sm:block">
                Cloud + Data + Security
              </div>
            </div>
          </div>

          {/* Page navigation */}
          <nav
            aria-label="Cloud services sections"
            className="relative -mb-px border-t border-[#d7e7f0] py-5"
          >
            <div className="flex gap-3 overflow-x-auto pb-1 text-sm font-bold text-[#526b8b]">
              {[
                ["Overview", "#overview"],
                ["Capabilities", "#capabilities"],
                ["Migration Approach", "#migration"],
                ["Tools & Technology", "#technology"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="shrink-0 rounded-full border border-[#d7e7f0] bg-white px-5 py-2.5 transition-colors hover:border-[#0aa6b5] hover:bg-[#dff7fa] hover:text-[#0b2e63]"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {/* =====================================================
          CLOUD VALUE PROPOSITION
      ====================================================== */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow eyebrow--accent">WHY CLOUD, WHY NOW?</p>

              <h2 className="heading-2">
                Technology that adapts as fast as your business.
              </h2>

              <p className="mt-6 leading-8 text-[#526b8b]">
                Adopting cloud and digital technologies gives organizations the
                agility to respond quickly, deliver better customer experiences,
                reach wider markets, and lower operational overhead.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                But cloud adoption is about more than changing where your
                applications run. It is about creating a technology foundation
                that supports the way your business operates today and where it
                wants to go tomorrow.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                With experience across complex cloud and digital initiatives,
                InversEra helps enterprises capture lasting value while
                strengthening the reliability of their IT environments.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-7"
              >
                Talk to Our Cloud Team
                <ArrowRight size={17} />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {cloudBenefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-[#d7e7f0] bg-gradient-to-br from-[#f0f9fc] to-white p-6"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#dff7fa] text-[#078b9b]">
                      <Icon size={24} />
                    </div>

                    <h3 className="heading-3 mb-3">{benefit.title}</h3>

                    <p className="text-sm leading-7 text-[#526b8b]">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CLOUD CAPABILITIES
      ====================================================== */}
      <section id="capabilities" className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--accent">OUR CLOUD CAPABILITIES</p>

            <h2 className="heading-2 heading--wide">
              End-to-end cloud expertise. From strategy to scale.
            </h2>

            <p className="section-intro">
              InversEra brings together cloud engineering, migration, analytics,
              and security capabilities to support your organization's digital
              journey.
            </p>
          </div>

          <div className="space-y-7">
            {cloudCapabilities.map((capability, index) => {
              const Icon = capability.icon;
              const reversed = index % 2 !== 0;

              return (
                <article
                  key={capability.number}
                  className="grid overflow-hidden rounded-3xl border border-[#d7e7f0] bg-white shadow-[0_8px_28px_rgba(11,46,99,0.05)] lg:grid-cols-2"
                >
                  {/* Image */}
                  <div
                    className={`relative min-h-[280px] overflow-hidden lg:min-h-[430px] ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={capability.image}
                      alt={`${capability.title} services`}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#06244b]/80 via-transparent to-transparent" />

                    <div className="absolute bottom-7 left-7 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md">
                        <Icon size={25} />
                      </div>

                      <span className="text-sm font-bold tracking-widest text-[#65e2e5]">
                        CLOUD CAPABILITY {capability.number}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center p-7 md:p-10">
                    <p className="eyebrow eyebrow--accent">
                      {capability.number} / CLOUD SERVICES
                    </p>

                    <h3 className="heading-2 !text-[clamp(1.65rem,3vw,2.25rem)]">
                      {capability.title}
                    </h3>

                    <p className="mt-3 font-bold text-[#078b9b]">
                      {capability.subtitle}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-[#526b8b]">
                      {capability.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {capability.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-6 text-[#526b8b]"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-1 shrink-0 text-[#0aa6b5]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#078b9b] transition-colors hover:text-[#0b2e63]"
                    >
                      Discuss this capability
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          MIGRATION APPROACH
      ====================================================== */}
      <section id="migration" className="section">
        <div className="container">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_0.7fr]">
            <div className="section-heading mb-0">
              <p className="eyebrow eyebrow--accent">
                A THOUGHTFUL MIGRATION APPROACH
              </p>

              <h2 className="heading-2">
                Modernize without losing business momentum.
              </h2>
            </div>

            <p className="section-intro md:pb-2">
              Successful cloud adoption requires careful planning, a clear
              understanding of dependencies, and disciplined execution. We
              approach migration as a business transformation, not just an
              infrastructure exercise.
            </p>
          </div>

          <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[10%] right-[10%] top-7 hidden border-t-2 border-dashed border-[#d7e7f0] lg:block" />

            {migrationSteps.map((step) => (
              <div key={step.number} className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#b8e9ed] bg-[#dff7fa] text-lg font-extrabold text-[#078b9b] shadow-sm">
                  {step.number}
                </div>

                <h3 className="heading-3 mb-3">{step.title}</h3>

                <p className="text-sm leading-7 text-[#526b8b]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#f0f9fc] p-7 md:flex md:items-center md:justify-between md:gap-8 md:p-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#078b9b]">
                YOUR CLOUD JOURNEY STARTS HERE
              </p>

              <h3 className="mt-2 text-xl font-extrabold text-[#0b2e63] md:text-2xl">
                Planning a cloud migration?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#526b8b]">
                Let's understand your current environment and identify the right
                migration approach.
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6 shrink-0 md:mt-0"
            >
              Discuss Migration <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGY
      ====================================================== */}
      <section id="technology" className="section section--tint">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow--accent">TOOLS & TECHNOLOGY</p>

            <h2 className="heading-2">Powered by leading cloud ecosystems.</h2>

            <p className="section-intro mx-auto">
              We work with established cloud technology ecosystems to help
              organizations build, migrate, and manage their digital
              environments.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-2xl gap-6 sm:grid-cols-2">
            {cloudTools.map((tool) => (
              <div
                key={tool.name}
                className="group flex min-h-[200px] flex-col items-center justify-center rounded-2xl border border-[#d7e7f0] bg-white p-8 text-center shadow-[0_8px_28px_rgba(11,46,99,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0aa6b5]/50 hover:shadow-lg"
              >
                <div className="flex h-20 w-24 items-center justify-center rounded-xl bg-[#f5fbfd] p-4 transition-colors group-hover:bg-[#dff7fa]">
                  <img
                    src={`https://cdn.simpleicons.org/${tool.slug}`}
                    alt={`${tool.name} logo`}
                    loading="lazy"
                    className="max-h-14 max-w-20 object-contain"
                  />
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-[#0b2e63]">
                  {tool.name}
                </h3>

                <p className="mt-1 text-sm text-[#6f829b]">
                  {tool.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-[#6f829b]">
            Cloud platform selection is based on your workloads, architecture,
            security, compliance, and business objectives.
          </p>
        </div>
      </section>

      {/* =====================================================
          WHY INVERSERA
      ====================================================== */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1100&q=85"
                alt="Modern collaborative enterprise workspace"
                loading="lazy"
                className="h-[380px] w-full rounded-3xl object-cover md:h-[470px]"
              />

              <div className="absolute bottom-5 left-5 rounded-xl bg-[#0b2e63] p-5 text-white shadow-xl md:bottom-8 md:left-8">
                <p className="text-sm font-semibold text-[#65e2e5]">
                  THE INVERSERA APPROACH
                </p>

                <p className="mt-1 text-xl font-extrabold">
                  Technology with purpose.
                </p>
              </div>
            </div>

            <div>
              <p className="eyebrow eyebrow--accent">WHY INVERSERA</p>

              <h2 className="heading-2">
                Cloud transformation with business at the centre.
              </h2>

              <p className="mt-5 leading-8 text-[#526b8b]">
                We believe successful technology transformation begins with
                understanding the business behind it. Our approach brings
                together engineering expertise, practical execution, and clear
                communication to help you make confident technology decisions.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  {
                    title: "Business-first decisions",
                    description:
                      "Cloud architecture and migration strategies aligned with your actual operational needs.",
                  },
                  {
                    title: "End-to-end capabilities",
                    description:
                      "From assessment and planning to engineering, migration, analytics, and security.",
                  },
                  {
                    title: "Reliability and continuity",
                    description:
                      "A structured approach that places operational stability and business continuity at the forefront.",
                  },
                  {
                    title: "Clear, practical communication",
                    description:
                      "No unnecessary jargon or complexity. We explain technology decisions in terms that matter to your business.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#dff7fa] text-[#078b9b]">
                      <CheckCircle2 size={17} />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#0b2e63]">{item.title}</h3>

                      <p className="mt-1 text-sm leading-6 text-[#526b8b]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL WHATSAPP CTA
      ====================================================== */}
      <section className="section section--navy relative overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0aa6b5]/15 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0aa6b5]/20 text-[#55d9df]">
              <CloudUpload size={29} />
            </div>

            <p className="eyebrow eyebrow--light">LET'S MOVE FORWARD</p>

            <h2 className="heading-2">
              Ready to make the cloud work for your business?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/75">
              Whether you're exploring cloud adoption, planning an
              infrastructure migration, building cloud applications, or
              strengthening your security environment, let's start a
              conversation.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn--large"
              >
                Discuss on WhatsApp
                <ArrowRight size={18} />
              </a>

              <a
                href="mailto:sheetal@inversera.com"
                className="btn btn-secondary btn--large"
              >
                Email Our Team
              </a>
            </div>

            <p className="mt-7 text-sm text-white/60">
              WhatsApp: +65 8235 9088
            </p>

            <p className="mt-2 text-sm text-white/50">
              Smarter cloud decisions. Stronger digital foundations. Greater
              business possibilities.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
