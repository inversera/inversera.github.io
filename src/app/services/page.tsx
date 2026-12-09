import Link from "next/link";
import {
  ArrowRight,
  Users,
  Code2,
  Cloud,
  ShieldCheck,
  CheckCircle2,
  Lightbulb,
  Target,
  Workflow,
  TrendingUp,
  Layers3,
  Headphones,
  Network,
  Zap,
  Building2,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "IT Services & Solutions | InversEra",
  description:
    "Explore InversEra's IT services, including IT staffing and team augmentation, engineering services, cloud solutions and migration, and managed IT services. Build, scale, and optimize your technology capabilities with us.",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: "IT Services & Technology Solutions | InversEra",
    description:
      "From IT staffing and engineering to cloud solutions and managed IT services, InversEra helps businesses build, scale, and manage reliable technology solutions.",
    url: "https://inversera.com/services/",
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

const services = [
  {
    number: "01",
    category: "PEOPLE & EXPERTISE",
    title: "IT Staffing & Team Augmentation",
    description:
      "Build stronger technology teams with professionals who understand both your industry and your business objectives.",
    features: [
      "Dedicated Team Augmentation",
      "Onshore & Offshore Staffing",
      "Technology Consultants",
      "Flexible Resource Engagement",
    ],
    icon: Users,
    href: "/services/it-staffing-team-augmentation/",
    color: "from-blue-50 to-cyan-50",
  },
  {
    number: "02",
    category: "ENGINEERING & INNOVATION",
    title: "Engineering Services",
    description:
      "Turn business challenges into engineered technology solutions through application development, modernization and innovation.",
    features: [
      "Architecture & Technology Advisory",
      "Custom Application Development",
      "Java, .NET & Microservices",
      "Application Transformation",
    ],
    icon: Code2,
    href: "/services/engineering-services/",
    color: "from-cyan-50 to-sky-50",
  },
  {
    number: "03",
    category: "CLOUD & TRANSFORMATION",
    title: "Cloud Solutions & Migration",
    description:
      "Build and adopt cloud, digital and mobile capabilities that improve agility, operational efficiency and business scalability.",
    features: [
      "Cloud Strategy & Consulting",
      "Cloud Migration & Modernization",
      "Azure & Cloud Solutions",
      "Digital Transformation",
    ],
    icon: Cloud,
    href: "/services/cloud-solutions-migration/",
    color: "from-sky-50 to-indigo-50",
  },
  {
    number: "04",
    category: "IT OPERATIONS & SUPPORT",
    title: "Managed IT Services",
    description:
      "Keep your technology environment dependable with proactive IT management, infrastructure monitoring and intelligent automation.",
    features: [
      "IT Helpdesk & End-User Support",
      "Infrastructure Monitoring",
      "IT Security & Maintenance",
      "ITSM, AI & Process Automation",
    ],
    icon: ShieldCheck,
    href: "/services/managed-it-services/",
    color: "from-teal-50 to-emerald-50",
  },
];

const advantages = [
  {
    icon: Target,
    title: "Business-first thinking",
    description:
      "We start with your business objectives and identify technology solutions that create meaningful outcomes.",
  },
  {
    icon: Building2,
    title: "Industry understanding",
    description:
      "We combine technical capabilities with an understanding of the industries, customers and operations we support.",
  },
  {
    icon: Users,
    title: "Flexible engagement",
    description:
      "Access the right expertise through engagement models that adapt to your business requirements.",
  },
  {
    icon: TrendingUp,
    title: "Built for what comes next",
    description:
      "We focus on sustainable technology, continuous improvement and solutions that evolve with your business.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, technology environment, challenges and desired outcomes.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We identify the right people, technology, architecture and engagement approach.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Our teams work alongside yours to implement solutions and deliver measurable progress.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "We continuously identify opportunities to optimize, modernize and create greater value.",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section className="home-section relative bg-gradient-to-br from-[#f5fbfd] via-white to-[#eaf8fb]">
        <div className="absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-[#0aa6b5]/5 blur-3xl" />

        <div className="home-section__inner relative">
          <div className="home-split home-split--hero">
            <div className="home-split__content">
              <p className="eyebrow eyebrow--accent">
                WHAT WE DO / OUR SERVICES
              </p>

              <h1 className="heading-1 heading--wide">
                Your Technology Partner,
                <span className="text-accent">
                  {" "}
                  From Strategy to Operations.
                </span>
              </h1>

              <p className="lead mt-6">
                From building the right team and engineering modern applications
                to transforming your cloud infrastructure and managing everyday
                IT operations, InversEra brings together the expertise your
                business needs to move forward.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact-us/"
                  className="btn btn-primary btn--large"
                >
                  Let's Talk <ArrowRight size={18} />
                </Link>

                <a
                  href="#our-services"
                  className="btn btn-secondary btn--large"
                >
                  Explore Our Services
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#526b8b]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Business-first approach
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Flexible engagement
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  End-to-end expertise
                </span>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="home-split__visual">
              <div className="relative mx-auto max-w-[540px]">
                <div className="absolute inset-8 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

                <div className="relative rounded-[28px] border border-[#d7e7f0] bg-white p-5 shadow-[0_20px_60px_rgba(11,46,99,0.10)] sm:p-7">
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#0aa6b5]">
                        INVERSERA
                      </p>
                      <h2 className="mt-1 text-xl font-extrabold text-[#0b2e63]">
                        Technology ecosystem
                      </h2>
                    </div>
                    <div className="rounded-full bg-[#dff7fa] p-3 text-[#078b9b]">
                      <Network size={25} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {services.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link
                          href={service.href}
                          key={service.number}
                          className={`group rounded-2xl border border-[#d7e7f0] bg-gradient-to-br ${service.color} p-4 transition-all hover:-translate-y-1 hover:shadow-lg`}
                        >
                          <div className="mb-5 flex items-center justify-between">
                            <Icon size={26} className="text-[#078b9b]" />
                            <span className="text-xs font-bold text-[#6f829b]">
                              {service.number}
                            </span>
                          </div>
                          <h3 className="text-sm font-extrabold leading-snug text-[#0b2e63]">
                            {service.title}
                          </h3>
                          <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#078b9b]">
                            Explore <ArrowRight size={13} />
                          </span>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#0b2e63] p-4 text-white">
                    <div className="rounded-lg bg-white/10 p-2">
                      <Workflow size={23} className="text-[#26c5d0]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">
                        One technology partner.
                      </p>
                      <p className="text-xs text-white/70">
                        Multiple capabilities. Connected outcomes.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-5 -left-3 rounded-xl border border-[#d7e7f0] bg-white px-4 py-3 shadow-lg sm:-left-7">
                  <div className="flex items-center gap-2">
                    <Zap size={19} className="text-[#0aa6b5]" />
                    <span className="text-xs font-bold text-[#0b2e63]">
                      Technology that moves you forward
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section section--compact">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow--accent">THE INVERSERA DIFFERENCE</p>
            <h2 className="heading-2">
              More than technology services.
              <span className="text-accent"> A partner in your progress.</span>
            </h2>
            <p className="section-intro mx-auto">
              Technology creates value when it solves real business problems. We
              bring together people, engineering, cloud capabilities and IT
              operations to help organisations simplify complexity and build for
              the future.
            </p>
          </div>
        </div>
      </section>

      {/* FOUR SERVICES */}
      <section id="our-services" className="section section--tint scroll-mt-20">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--accent">OUR CORE CAPABILITIES</p>
            <h2 className="heading-2">
              Everything your business needs to move forward.
            </h2>
            <p className="section-intro">
              Whether you need skilled professionals, a new application, a
              modern cloud environment or dependable IT operations, we have the
              capabilities to support your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className="card card--interactive flex flex-col bg-white p-6 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="icon-bubble">
                      <Icon />
                    </div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#d7e7f0]">
                      {service.number}
                    </span>
                  </div>

                  <p className="eyebrow eyebrow--accent mt-6">
                    {service.category}
                  </p>

                  <h3 className="heading-3 mb-3">{service.title}</h3>

                  <p className="small-copy mb-6">{service.description}</p>

                  <ul className="check-list mb-7 text-sm text-[#526b8b]">
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-[#d7e7f0] pt-5">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-sm font-extrabold text-[#078b9b] transition-colors hover:text-[#0b2e63]"
                    >
                      Explore Service
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONNECTED LIFECYCLE */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow eyebrow--accent">ONE CONNECTED APPROACH</p>
              <h2 className="heading-2">
                From building capabilities to keeping them running.
              </h2>
              <p className="section-intro">
                Successful technology is not a one-time project. It evolves with
                your business. Our services cover different stages of your
                technology journey, helping you build, transform and operate
                with confidence.
              </p>

              <Link href="/contact-us/" className="btn btn-primary mt-7">
                Discuss Your Requirements
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#d7e7f0] bg-[#f5fbfd] p-6">
                <Users size={29} className="mb-4 text-[#0aa6b5]" />
                <h3 className="font-extrabold text-[#0b2e63]">Build</h3>
                <p className="mt-2 text-sm text-[#526b8b]">
                  Get the right people and expertise to achieve your goals.
                </p>
              </div>

              <div className="rounded-2xl border border-[#d7e7f0] bg-[#f5fbfd] p-6">
                <Code2 size={29} className="mb-4 text-[#0aa6b5]" />
                <h3 className="font-extrabold text-[#0b2e63]">Engineer</h3>
                <p className="mt-2 text-sm text-[#526b8b]">
                  Develop applications and modernize existing systems.
                </p>
              </div>

              <div className="rounded-2xl border border-[#d7e7f0] bg-[#f5fbfd] p-6">
                <Cloud size={29} className="mb-4 text-[#0aa6b5]" />
                <h3 className="font-extrabold text-[#0b2e63]">Transform</h3>
                <p className="mt-2 text-sm text-[#526b8b]">
                  Adopt cloud technologies and scale digital capabilities.
                </p>
              </div>

              <div className="rounded-2xl border border-[#d7e7f0] bg-[#f5fbfd] p-6">
                <Headphones size={29} className="mb-4 text-[#0aa6b5]" />
                <h3 className="font-extrabold text-[#0b2e63]">Manage</h3>
                <p className="mt-2 text-sm text-[#526b8b]">
                  Maintain, support and continuously improve IT operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY INVERSERA */}
      <section className="section section--navy">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--light">WHY PARTNER WITH INVERSERA</p>
            <h2 className="heading-2">
              Technology decisions should begin with your business.
            </h2>
            <p className="section-intro">
              We believe the best technology partnerships are built on
              understanding, trust, practical thinking and a shared commitment
              to outcomes.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-all hover:bg-white/10"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-[#0aa6b5]/15 p-3 text-[#26c5d0]">
                    <Icon size={26} />
                  </div>
                  <h3 className="mb-3 text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-white/15 bg-white/[0.06] p-7 text-center sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#26c5d0]">
              OUR WORKING PHILOSOPHY
            </p>
            <h3 className="mx-auto mt-4 max-w-3xl text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              We don't just fix broken computers;
              <span className="text-[#26c5d0]">
                {" "}
                we prevent the disaster before it happens.
              </span>
            </h3>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section section--tint">
        <div className="container">
          <div className="section-heading mx-auto text-center">
            <p className="eyebrow eyebrow--accent">HOW WE WORK</p>
            <h2 className="heading-2">
              A practical approach. A shared direction.
            </h2>
            <p className="section-intro mx-auto">
              Every successful engagement begins with understanding what matters
              to your business.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="card h-full bg-white">
                  <span className="text-4xl font-extrabold text-[#d7e7f0]">
                    {step.number}
                  </span>
                  <h3 className="heading-3 mt-5 mb-3">{step.title}</h3>
                  <p className="small-copy">{step.description}</p>
                </div>
                {index !== 3 && (
                  <div className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 text-[#0aa6b5] lg:block">
                    <ArrowRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section section--navy">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#153f75] to-[#06244b] px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#0aa6b5]/20 blur-3xl" />
            <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

            <div className="relative mx-auto max-w-3xl">
              <p className="eyebrow eyebrow--light">
                LET'S MOVE YOUR BUSINESS FORWARD
              </p>
              <h2 className="heading-2 mt-3">
                Have a technology challenge?
                <span className="text-accent"> Let's solve it together.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75">
                Whether you need skilled professionals, application engineering,
                cloud transformation or reliable IT management, let's explore
                how InversEra can help.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link href="/contact-us/" className="btn btn-accent btn--large">
                  Talk to Our Team
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="https://wa.me/6582359088?text=Hello%20InversEra%2C%20I%20would%20like%20to%20discuss%20your%20technology%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn--large"
                >
                  Connect on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
