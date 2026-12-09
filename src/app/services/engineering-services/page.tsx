import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  GitBranch,
  Layers3,
  Lightbulb,
  LockKeyhole,
  Network,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Smartphone,
  Target,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

export const metadata = {
  title:
    "Engineering Services | Application Development & Modernization | InversEra",
  description:
    "Build, modernize, and transform business applications with InversEra. Explore technology advisory, custom application development, application maintenance, legacy modernization, and enterprise engineering services.",
  keywords: [
    "Engineering Services",
    "Application Development",
    "Software Engineering",
    "Application Modernization",
    "Java Development",
    "Spring Boot",
    "Microservices",
    "Application Migration",
    "Technology Advisory",
    "Application Maintenance",
  ],
  alternates: {
    canonical: "/services/engineering-services/",
  },
  openGraph: {
    title: "Engineering Services & Software Development | InversEra",
    description:
      "Build better technology with InversEra's engineering services. We deliver custom software development, application engineering, system integration, and modernization to help businesses innovate and scale.",
    url: "https://inversera.com/services/engineering-services/",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - Engineering Services",
      },
    ],
  },
};

const advisoryServices = [
  {
    icon: Compass,
    title: "Architecture & Technology Guidance",
    description:
      "Make informed technology decisions with architectural assessments, technology stack recommendations, and engineering guidance aligned with your business objectives.",
    points: [
      "Technology stack evaluation",
      "Solution architecture and design",
      "Scalability and performance considerations",
    ],
  },
  {
    icon: Lightbulb,
    title: "Feasibility & Proof-of-Concept Builds",
    description:
      "Validate ideas before committing significant resources. We help assess technical feasibility, test critical assumptions, and build working proofs of concept.",
    points: [
      "Technical feasibility assessment",
      "Rapid proof-of-concept development",
      "Risk and implementation evaluation",
    ],
  },
  {
    icon: Network,
    title: "Center of Excellence (CoE) Creation",
    description:
      "Establish repeatable engineering practices, technical standards, and governance frameworks that help development teams deliver consistently.",
    points: [
      "Engineering standards and best practices",
      "Reusable frameworks and guidelines",
      "Governance and continuous improvement",
    ],
  },
];

const developmentServices = [
  {
    icon: RefreshCw,
    title: "Application Lifecycle Maintenance",
    description:
      "Keep business-critical applications reliable, secure, and relevant through ongoing maintenance, enhancements, and continuous improvements.",
  },
  {
    icon: Code2,
    title: "Lean Open-Source JEE Solutions",
    description:
      "Build cost-effective enterprise applications using open-source Java technologies and modular engineering approaches.",
  },
  {
    icon: Blocks,
    title: "Microservices & Spring Boot Delivery",
    description:
      "Develop decoupled, modular applications that are easier to maintain, integrate, evolve, and scale as business demands change.",
  },
  {
    icon: Smartphone,
    title: "iOS & Android / Mobile Engineering",
    description:
      "Create mobile application experiences that extend your digital capabilities and connect users with your business services.",
  },
];

const transformationServices = [
  {
    icon: GitBranch,
    title: "Re-architecting to SOA Frameworks",
    description:
      "Restructure tightly coupled applications into service-oriented architectures, improving modularity, integration, and long-term flexibility.",
  },
  {
    icon: RefreshCw,
    title: "Legacy-to-Java Platform Transitions",
    description:
      "Move aging application environments towards modern Java platforms and open-source technologies through structured migration approaches.",
  },
  {
    icon: Zap,
    title: "Application Optimization & Modernization",
    description:
      "Improve application performance, maintainability, and scalability while preparing existing systems for evolving business requirements.",
  },
];

const technologyStack = [
  {
    name: "Microsoft",
    slug: "microsoft",
    description: "Enterprise technology ecosystem",
  },
  {
    name: ".NET",
    slug: "dotnet",
    description: "Application development framework",
  },
  {
    name: "Java",
    slug: "java",
    description: "Enterprise application development",
  },
  {
    name: "ReactJS",
    slug: "react",
    description: "Modern user interfaces",
  },
  {
    name: "Spring Boot",
    slug: "spring",
    description: "Java application framework",
  },
  {
    name: "AngularJS",
    slug: "angular",
    description: "Frontend application framework",
  },
  {
    name: "Oracle",
    slug: "oracle",
    description: "Enterprise database technology",
  },
  {
    name: "SQL Server",
    slug: "microsoftsqlserver",
    description: "Relational database platform",
  },
];

const engineeringPrinciples = [
  {
    icon: BrainCircuit,
    title: "People",
    description:
      "Experienced engineering minds who understand technology, business requirements, and the people who use the solutions.",
  },
  {
    icon: Workflow,
    title: "Processes",
    description:
      "Structured engineering practices, repeatable delivery methods, and governance that bring consistency to complex projects.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "AI-enabled practices, open-source technologies, and modern architectural thinking that help businesses stay ahead.",
  },
];

export default function EngineeringServicesPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* =====================================================
          HERO / OVERVIEW
      ====================================================== */}
      <section id="overview" className="relative overflow-hidden bg-[#f0f9fc]">
        <div className="absolute -right-32 -top-36 h-[500px] w-[500px] rounded-full bg-[#0aa6b5]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#0b2e63]/5 blur-3xl" />

        <div className="home-section__inner relative">
          <div className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="eyebrow eyebrow--accent">ENGINEERING SERVICES</p>

              <h1 className="heading-1 !max-w-[750px]">
                Build smarter.
                <span className="text-accent"> Modernize confidently.</span>
                Engineer for what's next.
              </h1>

              <p className="lead mt-6">
                Turning business challenges into engineered technology
                solutions. We help you build software applications, adaptable
                digital platforms, and next-generation capabilities that create
                a lasting competitive edge.
              </p>

              <p className="mt-5 max-w-xl leading-8 text-[#526b8b]">
                From early-stage technology advisory to custom application
                development and legacy transformation, InversEra brings the
                right people, processes, and innovation together to move your
                business forward.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact-us/"
                  className="btn btn-primary btn--large"
                >
                  Discuss Your Project
                  <ArrowRight size={18} />
                </Link>

                <Link href="#advisory" className="btn btn-secondary btn--large">
                  Explore Our Capabilities
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#526b8b]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Business-first engineering
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Modern architecture
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Future-ready platforms
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[28px] shadow-2xl shadow-[#0b2e63]/15">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=90"
                  alt="Technology engineering and digital circuit development"
                  className="h-[380px] w-full object-cover md:h-[510px]"
                />

                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-t from-[#06244b]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-9">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#65e2e5]">
                    ENGINEERING THE NEXT
                  </p>
                  <h2 className="max-w-md text-2xl font-extrabold leading-tight text-white md:text-3xl">
                    Technology that works today. Architecture ready for
                    tomorrow.
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                    From application foundations to enterprise-scale
                    transformation.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-5 hidden max-w-[225px] rounded-2xl border border-[#d7e7f0] bg-white p-5 shadow-xl md:block lg:-left-10">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff7fa] text-[#078b9b]">
                  <Layers3 size={23} />
                </div>
                <p className="font-extrabold text-[#0b2e63]">Built to evolve</p>
                <p className="mt-1 text-xs leading-5 text-[#526b8b]">
                  Adaptable applications. Modular architecture. Sustainable
                  engineering.
                </p>
              </div>

              <div className="absolute -right-3 -top-5 hidden rounded-full border border-[#d7e7f0] bg-white px-5 py-3 text-sm font-bold text-[#0b2e63] shadow-lg sm:block">
                People + Process + Innovation
              </div>
            </div>
          </div>

          {/* Section navigation */}
          <nav
            aria-label="Engineering services sections"
            className="relative -mb-px border-t border-[#d7e7f0] py-5"
          >
            <div className="flex gap-3 overflow-x-auto pb-1 text-sm font-bold text-[#526b8b]">
              {[
                ["Overview", "#overview"],
                ["Advisory", "#advisory"],
                ["Custom Development", "#custom-development"],
                ["Transformation", "#transformation"],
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
          OUR APPROACH
      ====================================================== */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow eyebrow--accent">
                THE INVERSERA ENGINEERING APPROACH
              </p>

              <h2 className="heading-2">
                Exceptional engineering comes from bringing the right things
                together.
              </h2>

              <p className="mt-6 leading-8 text-[#526b8b]">
                Building great applications is about more than writing code. It
                requires a clear understanding of business objectives, the right
                architectural decisions, disciplined engineering practices, and
                a willingness to innovate.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                InversEra's strength in application services comes from
                combining three essential dimensions: people who know their
                craft, processes that enable consistent delivery, and innovation
                that keeps solutions relevant.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                This approach helps organisations build new capabilities while
                ensuring existing technology continues to deliver value.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {engineeringPrinciples.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#d7e7f0] bg-gradient-to-br from-[#f0f9fc] to-white p-6"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#dff7fa] text-[#078b9b]">
                      <Icon size={25} />
                    </div>

                    <span className="text-xs font-bold tracking-widest text-[#078b9b]">
                      0{index + 1}
                    </span>

                    <h3 className="heading-3 mt-2 mb-3">{item.title}</h3>

                    <p className="text-sm leading-7 text-[#526b8b]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          ADVISORY
      ====================================================== */}
      <section id="advisory" className="section section--tint">
        <div className="container">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_0.7fr]">
            <div className="section-heading mb-0">
              <p className="eyebrow eyebrow--accent">01 / ADVISORY SERVICES</p>

              <h2 className="heading-2">
                Make the right technology decisions before you build.
              </h2>
            </div>

            <p className="section-intro md:pb-2">
              Smarter engineering starts with smarter decisions. Our consulting
              and assessment practices help you establish the right technical
              foundation before and during application development.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {advisoryServices.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="card card--plain card--interactive"
                >
                  <div className="icon-bubble mb-5">
                    <Icon size={24} />
                  </div>

                  <h3 className="heading-3 mb-3">{service.title}</h3>

                  <p className="text-sm leading-7 text-[#526b8b]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-[#d7e7f0] pt-5">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-sm leading-6 text-[#526b8b]"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-1 shrink-0 text-[#0aa6b5]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-[#0b2e63] p-7 md:flex md:items-center md:justify-between md:gap-8 md:p-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#65e2e5]">
                START WITH CLARITY
              </p>
              <h3 className="mt-2 text-xl font-extrabold text-white md:text-2xl">
                Not sure which technology direction is right for you?
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/70">
                Let's assess your requirements and identify a practical way
                forward.
              </p>
            </div>

            <Link
              href="/contact-us/"
              className="btn btn-accent mt-6 shrink-0 md:mt-0"
            >
              Talk to Our Experts <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          CUSTOM DEVELOPMENT
      ====================================================== */}
      <section id="custom-development" className="section">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1100&q=85"
                alt="Software engineers working on application development"
                loading="lazy"
                className="h-[400px] w-full rounded-3xl object-cover md:h-[470px]"
              />

              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-[#06244b]/90 p-5 backdrop-blur-sm md:bottom-8 md:left-8 md:right-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#65e2e5]">
                  ENGINEERED FOR CHANGE
                </p>
                <p className="mt-2 text-xl font-extrabold text-white">
                  Modular. Maintainable. Scalable.
                </p>
              </div>
            </div>

            <div>
              <p className="eyebrow eyebrow--accent">
                02 / CUSTOM APPLICATION DEVELOPMENT & MAINTENANCE
              </p>

              <h2 className="heading-2">
                Build applications that grow with your business.
              </h2>

              <p className="mt-5 leading-8 text-[#526b8b]">
                Our engineering teams accelerate software delivery through
                AI-enabled practices, modular service-oriented design, and lean
                open-source JEE frameworks that keep systems agile and
                cost-effective.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                Whether building on Java or Microsoft technology stacks, we
                leverage technologies such as Spring Boot and microservices to
                develop decoupled applications that are easier to maintain,
                update, integrate, and scale.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {developmentServices.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="flex gap-4 rounded-xl border border-[#d7e7f0] bg-white p-4 transition-all hover:border-[#0aa6b5]/50 hover:shadow-md"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#dff7fa] text-[#078b9b]">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="font-bold leading-6 text-[#0b2e63]">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-xs leading-6 text-[#526b8b]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link href="/contact-us/" className="btn btn-primary mt-8">
                Discuss Your Application <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TRANSFORMATION
      ====================================================== */}
      <section id="transformation" className="section section--navy">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <p className="eyebrow eyebrow--light">
                03 / APPLICATION TRANSFORMATION & MIGRATION
              </p>

              <h2 className="heading-2">
                Your legacy shouldn't limit your future.
              </h2>

              <p className="mt-6 max-w-2xl leading-8 text-white/75">
                Many organisations rely on applications that have served them
                for years. But as business requirements evolve, older
                architectures can become difficult to maintain, integrate, and
                scale.
              </p>

              <p className="mt-4 max-w-2xl leading-8 text-white/75">
                We help organisations evolve aging software into resilient,
                future-ready platforms. From migrating legacy workloads onto
                modern Java environments to restructuring monoliths into
                service-oriented architectures, we give applications the
                flexibility today's workloads demand.
              </p>

              <p className="mt-4 max-w-2xl leading-8 text-white/75">
                With our focus on open-source transformation, we also support
                the transition of existing systems towards modern open-source
                technology stacks.
              </p>

              <div className="mt-9 space-y-5">
                {transformationServices.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="flex gap-4 border-b border-white/15 pb-5 last:border-0"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0aa6b5]/20 text-[#55d9df]">
                        <Icon size={22} />
                      </div>

                      <div>
                        <h3 className="font-bold text-white">
                          {service.title}
                        </h3>
                        <p className="mt-1 text-sm leading-7 text-white/65">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1100&q=85"
                alt="Digital technology infrastructure representing application transformation"
                loading="lazy"
                className="h-[380px] w-full rounded-3xl object-cover md:h-[480px]"
              />

              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-[#06244b]/75 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#65e2e5]">
                  FROM LEGACY TO NEXT-GENERATION
                </p>
                <h3 className="mt-2 text-2xl font-extrabold text-white">
                  Preserve what works. Transform what holds you back.
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGY STACK
      ====================================================== */}
      <section id="technology" className="section section--tint">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow--accent">04 / TOOLS & TECHNOLOGY</p>

            <h2 className="heading-2">
              The right technology for the right solution.
            </h2>

            <p className="section-intro mx-auto">
              We work across established enterprise ecosystems and modern
              application technologies to help build, integrate, and modernize
              business-critical solutions.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {technologyStack.map((technology) => (
              <div
                key={technology.name}
                className="group flex min-h-[170px] flex-col items-center justify-center rounded-2xl border border-[#d7e7f0] bg-white p-5 text-center shadow-[0_8px_28px_rgba(11,46,99,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0aa6b5]/50 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#f5fbfd] p-2 transition-colors group-hover:bg-[#dff7fa]">
                  <img
                    src={`https://cdn.simpleicons.org/${technology.slug}`}
                    alt={`${technology.name} logo`}
                    loading="lazy"
                    className="h-10 w-10 object-contain"
                  />
                </div>

                <h3 className="mt-4 font-extrabold text-[#0b2e63]">
                  {technology.name}
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#6f829b]">
                  {technology.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-[#6f829b]">
            Technology selection is driven by solution requirements,
            architecture, scalability, and long-term maintainability.
          </p>
        </div>
      </section>

      {/* =====================================================
          WHY INVERSERA
      ====================================================== */}
      <section className="section">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow--accent">THE INVERSERA DIFFERENCE</p>

            <h2 className="heading-2">
              We engineer solutions, not just software.
            </h2>

            <p className="section-intro mx-auto">
              Technology creates value when it solves real problems, simplifies
              operations, and gives businesses the freedom to grow and innovate.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Business-led engineering",
                description:
                  "We begin with the problem you want to solve, not a technology we want to sell.",
              },
              {
                icon: ShieldCheck,
                title: "Sustainable architecture",
                description:
                  "We value maintainability, modularity, and the ability to adapt as your business evolves.",
              },
              {
                icon: Rocket,
                title: "Future-ready innovation",
                description:
                  "We embrace modern engineering practices and emerging capabilities to help you stay competitive.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#d7e7f0] bg-white p-7 shadow-[0_8px_28px_rgba(11,46,99,0.05)]"
                >
                  <div className="icon-bubble mb-5">
                    <Icon size={25} />
                  </div>

                  <h3 className="heading-3 mb-3">{item.title}</h3>

                  <p className="text-sm leading-7 text-[#526b8b]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ====================================================== */}
      <section className="section section--navy relative overflow-hidden">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0aa6b5]/15 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0aa6b5]/20 text-[#55d9df]">
              <Wrench size={28} />
            </div>

            <p className="eyebrow eyebrow--light">LET'S ENGINEER WHAT'S NEXT</p>

            <h2 className="heading-2">
              Have an application to build, modernize, or transform?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/75">
              Whether you are starting with an idea, improving an existing
              application, or planning a technology transformation, let's
              discuss how InversEra can help.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact-us/" className="btn btn-accent btn--large">
                Let's Talk Engineering <ArrowRight size={18} />
              </Link>

              <a
                href="mailto:sheetal@inversera.com"
                className="btn btn-secondary btn--large"
              >
                Email Our Team
              </a>
            </div>

            <p className="mt-7 text-sm text-white/55">
              Better architecture. Smarter engineering. Greater possibilities.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
