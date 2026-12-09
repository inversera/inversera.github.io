import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Activity,
  ShieldCheck,
  BrainCircuit,
  Database,
  Network,
  Stethoscope,
  HeartPulse,
  FileCheck,
  ChartNoAxesCombined,
  LockKeyhole,
  Workflow,
  Microscope,
  Sparkles,
  Building2,
  Lightbulb,
  Target,
  Users,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve | Healthcare & Insurance | InversEra",
  description:
    "Discover how InversEra helps healthcare and insurance organizations transform operations through AI, predictive analytics, data engineering, and intelligent technology solutions.",
  alternates: {
    canonical: "https://inversera.com/industries/",
  },
  openGraph: {
    title: "Industries We Serve | InversEra",
    description:
      "Industry-focused technology, AI, and data-driven solutions for healthcare and insurance.",
    url: "https://inversera.com/industries/",
    siteName: "InversEra",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - IT Services and Technology Solutions",
      },
    ],
  },
};

const industries = [
  {
    number: "01",
    name: "Healthcare",
    subtitle: "Intelligence for better health outcomes.",
    description:
      "Bringing together clinical intelligence, patient data, predictive analytics, and AI to help healthcare professionals make more informed decisions and move towards proactive, personalized care.",
    href: "/industries/healthcare/",
    icon: HeartPulse,
    capabilities: [
      "AI-assisted clinical decision support",
      "Predictive health risk analytics",
      "Patient data intelligence",
      "Personalized and preventive healthcare",
    ],
    tags: ["Healthcare AI", "Predictive Analytics", "Clinical Intelligence"],
    accent: "from-cyan-50 to-blue-50",
    visual: "bg-cyan-50",
  },
  {
    number: "02",
    name: "Insurance",
    subtitle: "Smarter risk. Faster decisions.",
    description:
      "Helping insurance organizations harness data, automation, and intelligent analytics to improve risk assessment, streamline claims processes, strengthen fraud detection, and deliver better customer experiences.",
    href: "/industries/insurance/",
    icon: ShieldCheck,
    capabilities: [
      "Intelligent underwriting and risk assessment",
      "Claims workflow automation",
      "Fraud detection and anomaly analytics",
      "Customer and policy intelligence",
    ],
    tags: ["InsurTech", "Risk Intelligence", "Process Automation"],
    accent: "from-teal-50 to-emerald-50",
    visual: "bg-teal-50",
  },
];

const strengths = [
  {
    icon: BrainCircuit,
    title: "Applied AI & Intelligence",
    description:
      "Turning complex industry data into actionable insights using machine learning, predictive models, and intelligent automation.",
  },
  {
    icon: Database,
    title: "Data-Driven Foundations",
    description:
      "Building reliable data ecosystems that connect fragmented information and make it useful for better business decisions.",
  },
  {
    icon: Users,
    title: "Domain-Led Approach",
    description:
      "Working alongside experienced domain specialists to ensure technology addresses real-world industry challenges.",
  },
  {
    icon: Workflow,
    title: "Intelligent Workflows",
    description:
      "Modernizing business processes through automation, connected systems, and thoughtfully designed digital experiences.",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand the Domain",
    description:
      "We collaborate with industry stakeholders and domain specialists to understand operational realities, challenges, and business objectives.",
    icon: Microscope,
  },
  {
    number: "02",
    title: "Connect the Data",
    description:
      "We identify meaningful data sources, build integration pipelines, and establish the foundations for reliable analytics and intelligence.",
    icon: Network,
  },
  {
    number: "03",
    title: "Apply Intelligence",
    description:
      "We explore AI, machine learning, predictive analytics, and automation to address specific industry problems.",
    icon: Sparkles,
  },
  {
    number: "04",
    title: "Deliver Measurable Value",
    description:
      "We focus on practical implementation, continuous improvement, and solutions that can evolve with changing industry needs.",
    icon: TrendingUp,
  },
];

export default function IndustriesPage() {
  return (
    <main>
      {/* HERO */}
      <section className="home-section relative overflow-hidden bg-gradient-to-br from-[#f4fbfd] via-white to-[#eaf8fb]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[440px] w-[440px] rounded-full bg-[#0aa6b5]/[0.07] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[350px] w-[350px] rounded-full bg-blue-100/60 blur-3xl" />

        <div className="home-section__inner relative">
          <div className="home-split home-split--hero !py-20 md:!py-28">
            <div className="home-split__content">
              <p className="eyebrow eyebrow--accent">INDUSTRIES WE SERVE</p>

              <h1 className="heading-1 heading--wide">
                Technology That Understands Your{" "}
                <span className="text-accent">Industry.</span>
              </h1>

              <p className="lead mt-6">
                Every industry has its own complexities. We combine domain
                expertise, data intelligence, and modern technology to solve
                meaningful business challenges and create opportunities for
                transformation.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#industries" className="btn btn-primary btn--large">
                  Explore Industries
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/contact-us/"
                  className="btn btn-secondary btn--large"
                >
                  Discuss Your Needs
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-[#526b8b]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Domain Expertise
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Data-Driven
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  AI-Enabled
                </span>
              </div>
            </div>

            {/* Industry intelligence visual */}
            <div className="home-split__visual">
              <div className="relative mx-auto max-w-[540px]">
                <div className="absolute inset-8 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

                <div className="relative rounded-[2rem] border border-[#d7e7f0] bg-white/90 p-5 shadow-[0_25px_80px_rgba(11,46,99,0.12)] sm:p-8">
                  <div className="flex items-center justify-between border-b border-[#e5eef3] pb-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#078b9b]">
                        INVERSERA INTELLIGENCE
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-[#0b2e63]">
                        Industry Intelligence
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#e5f8f8] p-3 text-[#078b9b]">
                      <Activity size={25} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-7">
                    <div className="rounded-2xl border border-[#dceef4] bg-gradient-to-br from-cyan-50 to-white p-5">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#d8f5f6] text-[#078b9b]">
                        <Stethoscope size={26} />
                      </div>
                      <p className="text-sm font-bold text-[#0b2e63]">
                        Healthcare
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#526b8b]">
                        Clinical and predictive intelligence
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#dceef4] bg-gradient-to-br from-teal-50 to-white p-5">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#d8f5f1] text-[#078b85]">
                        <ShieldCheck size={26} />
                      </div>
                      <p className="text-sm font-bold text-[#0b2e63]">
                        Insurance
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#526b8b]">
                        Risk and decision intelligence
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#0b2e63] p-5 text-white sm:p-6">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-white/10 p-3 text-[#38d1d2]">
                        <BrainCircuit size={25} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                          Our foundation
                        </p>
                        <p className="font-bold">Data + Domain + Technology</p>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                      <div className="rounded-lg bg-white/10 p-3">AI & ML</div>
                      <div className="rounded-lg bg-white/10 p-3">
                        Analytics
                      </div>
                      <div className="rounded-lg bg-white/10 p-3">
                        Automation
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-xl border border-[#d7e7f0] bg-white p-4 shadow-xl sm:flex">
                  <div className="rounded-lg bg-[#e5f8f8] p-2 text-[#078b9b]">
                    <ChartNoAxesCombined size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#0b2e63]">
                      Intelligence-led
                    </p>
                    <p className="text-[11px] text-[#6f829b]">
                      Better-informed decisions
                    </p>
                  </div>
                </div>

                <div className="absolute -right-3 -top-5 hidden rounded-xl border border-[#d7e7f0] bg-white p-4 shadow-xl sm:block">
                  <div className="flex items-center gap-2 text-[#078b9b]">
                    <Sparkles size={18} />
                    <span className="text-xs font-bold text-[#0b2e63]">
                      Industry Focused
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRY INTRO */}
      <section className="home-section section section--compact">
        <div className="home-section__inner">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow--accent">
              INDUSTRY-SPECIFIC SOLUTIONS
            </p>
            <h2 className="heading-2">
              Deep Expertise.{" "}
              <span className="text-accent">Practical Innovation.</span>
            </h2>
            <p className="section-intro mx-auto">
              We focus on industries where the intelligent use of technology and
              data can make a meaningful difference. Our approach combines
              technical capabilities with domain knowledge to build solutions
              around real business needs.
            </p>
          </div>
        </div>
      </section>

      {/* INDUSTRY CARDS */}
      <section id="industries" className="home-section section pt-4">
        <div className="home-section__inner">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.number}
                  className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#d7e7f0] bg-white shadow-[0_8px_28px_rgba(11,46,99,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0aa6b5]/50 hover:shadow-[0_20px_45px_rgba(11,46,99,0.11)]"
                >
                  <div
                    className={`relative overflow-hidden bg-gradient-to-br ${industry.accent} px-7 py-9 sm:px-9`}
                  >
                    <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border-[35px] border-white/40" />
                    <div className="relative flex items-start justify-between">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#078b9b] shadow-sm">
                        <Icon size={34} strokeWidth={1.7} />
                      </div>
                      <span className="text-5xl font-black tracking-tighter text-[#0b2e63]/10">
                        {industry.number}
                      </span>
                    </div>

                    <div className="relative mt-8">
                      <h3 className="text-3xl font-extrabold tracking-tight text-[#0b2e63] sm:text-4xl">
                        {industry.name}
                      </h3>
                      <p className="mt-2 text-lg font-semibold text-[#078b9b]">
                        {industry.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-9">
                    <p className="leading-7 text-[#526b8b]">
                      {industry.description}
                    </p>

                    <div className="mt-7">
                      <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[#0b2e63]">
                        Focus Areas
                      </p>
                      <ul className="grid gap-3 sm:grid-cols-2">
                        {industry.capabilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm leading-6 text-[#526b8b]"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-1 shrink-0 text-[#0aa6b5]"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                      {industry.tags.map((tag) => (
                        <span key={tag} className="pill">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-9 border-t border-[#e5eef3] pt-6">
                      <Link
                        href={industry.href}
                        className="inline-flex items-center gap-2 font-bold text-[#078b9b] transition-all group-hover:gap-3 hover:text-[#0b2e63]"
                      >
                        Explore {industry.name} Solutions
                        <ArrowRight size={19} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="home-section section section--tint">
        <div className="home-section__inner">
          <div className="section-heading">
            <p className="eyebrow eyebrow--accent">THE INVERSERA ADVANTAGE</p>
            <h2 className="heading-2 heading--wide">
              Technology Alone Is Not Enough.{" "}
              <span className="text-accent">Context Matters.</span>
            </h2>
            <p className="section-intro">
              Successful industry transformation requires more than implementing
              the latest technology. It requires understanding the domain,
              interpreting data correctly, and solving the right problems.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="card card--interactive bg-white"
                >
                  <div className="icon-bubble mb-5">
                    <Icon size={25} />
                  </div>
                  <h3 className="heading-3">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#526b8b]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="home-section section">
        <div className="home-section__inner">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="eyebrow eyebrow--accent">HOW WE WORK</p>
            <h2 className="heading-2">
              From Industry Challenges to{" "}
              <span className="text-accent">Intelligent Solutions.</span>
            </h2>
            <p className="section-intro mx-auto">
              A structured, collaborative approach that connects industry
              knowledge with data and technology.
            </p>
          </div>

          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-9 hidden h-px bg-[#d7e7f0] lg:block" />

            {approach.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.number} className="relative text-center">
                  <div className="relative mx-auto mb-6 flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-[#d7e7f0] bg-white text-[#078b9b] shadow-[0_5px_20px_rgba(11,46,99,0.07)]">
                    <Icon size={30} />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0b2e63] text-xs font-bold text-white">
                      {item.number.slice(1)}
                    </span>
                  </div>

                  <h3 className="heading-3">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#526b8b]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY FOUNDATION */}
      <section className="home-section section section--navy">
        <div className="home-section__inner">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow eyebrow--light">
                OUR TECHNOLOGY FOUNDATION
              </p>
              <h2 className="heading-2 heading--wide">
                The Right Technology.{" "}
                <span className="text-accent">Applied with Purpose.</span>
              </h2>
              <p className="mt-5 leading-8 text-white/75">
                We bring together modern engineering, data infrastructure,
                artificial intelligence, and cloud technologies to create
                solutions that address industry-specific requirements.
              </p>
              <Link href="/services/" className="btn btn-secondary mt-8">
                Explore Our Technology Services
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: BrainCircuit,
                  title: "Artificial Intelligence",
                  desc: "Machine learning, predictive models and intelligent systems.",
                },
                {
                  icon: Database,
                  title: "Data Engineering",
                  desc: "Data integration, pipelines, platforms and analytics.",
                },
                {
                  icon: Workflow,
                  title: "Automation",
                  desc: "Intelligent workflows and process optimization.",
                },
                {
                  icon: LockKeyhole,
                  title: "Security & Governance",
                  desc: "Responsible data practices, security and access controls.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 transition-colors hover:bg-white/[0.12] sm:p-6"
                  >
                    <Icon size={28} className="mb-5 text-[#35d0d2]" />
                    <h3 className="text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-white/65">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP / DOMAIN EXPERTISE */}
      <section className="home-section section section--tint">
        <div className="home-section__inner">
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#d7e7f0] bg-white p-7 shadow-[0_8px_28px_rgba(11,46,99,0.05)] sm:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <div className="icon-bubble mx-auto mb-6">
                <Building2 size={27} />
              </div>

              <p className="eyebrow eyebrow--accent">
                COLLABORATION & DOMAIN EXPERTISE
              </p>

              <h2 className="heading-2">
                Built on Expertise.{" "}
                <span className="text-accent">Driven by Collaboration.</span>
              </h2>

              <p className="mt-5 leading-8 text-[#526b8b]">
                We collaborate with experienced healthcare and insurance domain
                specialists to bring industry context into technology
                development. This combination helps bridge the gap between
                complex domain requirements and practical digital solutions.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <span className="pill">
                  <Users size={14} />
                  Domain Specialists
                </span>
                <span className="pill">
                  <Target size={14} />
                  Problem-First Thinking
                </span>
                <span className="pill">
                  <Lightbulb size={14} />
                  Practical Innovation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-section section section--navy">
        <div className="home-section__inner">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow--light">
              LET'S BUILD SOMETHING MEANINGFUL
            </p>

            <h2 className="heading-2">
              Your Industry Has Unique Challenges.{" "}
              <span className="text-accent">Let's Solve Them Together.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/75">
              Whether you are exploring AI adoption, modernizing existing
              systems, or building a data-driven future, let's discuss how
              InversEra can help.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact-us/" className="btn btn-accent btn--large">
                Talk to Our Team
                <ArrowRight size={19} />
              </Link>

              <Link href="/services/" className="btn btn-secondary btn--large">
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
