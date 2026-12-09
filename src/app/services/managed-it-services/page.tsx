import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  CloudCog,
  Headset,
  Laptop,
  LifeBuoy,
  LockKeyhole,
  MonitorCheck,
  Network,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Managed IT Services | Proactive IT Support & Management | InversEra",
  description:
    "Keep your business running with InversEra Managed IT Services. Get proactive IT support, infrastructure management, ITSM, AI and RPA automation, and reliable technology operations.",
  keywords: [
    "Managed IT Services",
    "IT Support Services",
    "Proactive IT Management",
    "IT Infrastructure Management",
    "ITSM Solutions",
    "AI Automation",
    "RPA Solutions",
    "IT Helpdesk",
    "IT Outsourcing",
  ],
  alternates: {
    canonical: "/services/managed-it-services",
  },
  openGraph: {
    title: "Managed IT Services | InversEra",
    description:
      "You run the business. We keep IT running. Discover proactive IT support, management and automation solutions.",
    url: "/services/managed-it-services",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - IT Staffing and Team Augmentation Services",
      },
    ],
  },
};

const whatsappNumber = "6582359088";

const whatsappMessage =
  "Hi InversEra team, I'm interested in your Managed IT Services. I'd like to discuss our IT support, infrastructure management, and proactive IT requirements. Please get in touch.";

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

const capabilities = [
  {
    icon: Headset,
    title: "IT Helpdesk & End-User Support",
    description:
      "Give your employees dependable technical assistance with responsive support for everyday IT issues, troubleshooting, and user requests.",
    points: [
      "Technical support and troubleshooting",
      "Desktop, laptop and application support",
      "User onboarding and offboarding assistance",
      "Incident and service request management",
    ],
  },
  {
    icon: MonitorCheck,
    title: "Infrastructure Monitoring & Management",
    description:
      "Maintain visibility over your IT environment with proactive monitoring and ongoing infrastructure management.",
    points: [
      "Server and network monitoring",
      "Infrastructure health checks",
      "Performance and availability monitoring",
      "Issue identification and escalation",
    ],
  },
  {
    icon: ShieldCheck,
    title: "IT Security & Maintenance",
    description:
      "Strengthen your technology environment through consistent maintenance, security hygiene, and risk-aware IT operations.",
    points: [
      "Patch and update management",
      "Endpoint protection coordination",
      "Access and user account management",
      "Backup monitoring and recovery readiness",
    ],
  },
  {
    icon: Settings,
    title: "IT Operations & Administration",
    description:
      "Keep everyday IT operations organised, documented, and aligned with your business requirements.",
    points: [
      "IT asset and configuration management",
      "Software and license administration",
      "Vendor and technology coordination",
      "IT documentation and reporting",
    ],
  },
];

const automationServices = [
  {
    icon: Workflow,
    title: "IT Service Management (ITSM)",
    description:
      "Bring structure, visibility and accountability to IT service delivery with organised workflows and service management practices.",
    points: [
      "Incident and problem management",
      "Change and service request workflows",
      "Service desk process optimisation",
      "Service reporting and performance visibility",
    ],
  },
  {
    icon: Bot,
    title: "AI-Powered IT Operations",
    description:
      "Explore how AI can simplify IT operations, improve knowledge access, and help support teams resolve issues more efficiently.",
    points: [
      "AI-assisted service desk workflows",
      "Knowledge base and self-service enablement",
      "Intelligent ticket categorisation",
      "Support workflow assistance",
    ],
  },
  {
    icon: Zap,
    title: "RPA & Workflow Automation",
    description:
      "Reduce repetitive manual work by automating routine IT and administrative processes.",
    points: [
      "Automated user provisioning workflows",
      "Routine IT administration automation",
      "Data processing and report automation",
      "Cross-system workflow integration",
    ],
  },
];

const engagementSteps = [
  {
    number: "01",
    title: "Understand & Assess",
    description:
      "We begin by understanding your business, existing IT environment, challenges, and operational priorities.",
  },
  {
    number: "02",
    title: "Plan & Transition",
    description:
      "We establish support processes, responsibilities, documentation, escalation paths, and an appropriate service model.",
  },
  {
    number: "03",
    title: "Manage & Monitor",
    description:
      "Our team supports your IT environment through ongoing maintenance, monitoring, troubleshooting, and service management.",
  },
  {
    number: "04",
    title: "Improve & Optimise",
    description:
      "We review recurring issues, identify improvement opportunities, and explore automation to make IT operations more efficient.",
  },
];

const advantages = [
  {
    icon: Activity,
    title: "Proactive, Not Reactive",
    description:
      "We focus on identifying potential issues early, reducing avoidable disruptions rather than simply responding when something breaks.",
  },
  {
    icon: UsersIcon,
    title: "Experienced IT Professionals",
    description:
      "Access skilled technology professionals who understand business IT environments and practical operational challenges.",
  },
  {
    icon: Network,
    title: "Flexible Delivery Models",
    description:
      "Choose an engagement model that fits your business, with onshore accountability and flexible global delivery capabilities.",
  },
  {
    icon: Sparkles,
    title: "Automation-Driven Efficiency",
    description:
      "Combine IT service management with AI and RPA opportunities to streamline processes and reduce repetitive work.",
  },
  {
    icon: LifeBuoy,
    title: "Human-Centric Support",
    description:
      "We believe good IT support starts with listening, clear communication, and understanding the people behind the technology.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description:
      "We look beyond immediate fixes to improve service processes, technology reliability, and operational efficiency over time.",
  },
];

// Simple local component icon alias
function UsersIcon(props: React.ComponentProps<typeof Headset>) {
  return <Headset {...props} />;
}

export default function ManagedITServicesPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-800">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[var(--color-navy-deep)] text-white">
        <div className="absolute inset-0 -z-10 opacity-20">
          <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-cyan-300/30" />
          <div className="absolute -right-20 -top-20 h-[380px] w-[380px] rounded-full border border-cyan-300/30" />
          <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
        </div>

        <div className="container relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-200">
              <Activity size={16} />
              Managed IT Services
            </div>

            <h1
              className="max-w-3xl text-4xl leading-tight font-bold tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: "var(--color-white)" }}
            >
              You Run the Business.
              <span className="mt-2 block text-[#26c5d0]">
                We Keep IT Running.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-blue-100">
              Technology should enable your business, not slow it down.
              InversEra provides proactive IT management, dependable technical
              support, and intelligent automation to keep your technology
              environment running smoothly.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary inline-flex items-center gap-2"
                style={{
                  color: "var(--color-white)",
                  backgroundColor: "var(--color-teal-dark)",
                  borderColor: "var(--color-teal-dark)",
                }}
              >
                Discuss Your IT Needs
                <ArrowRight size={18} />
              </a>

              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
                style={{ color: "var(--color-white)" }}
              >
                Explore Capabilities
                <ArrowDown size={17} />
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-blue-100">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#26c5d0]" />
                Proactive Support
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#26c5d0]" />
                Flexible Engagement
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-[#26c5d0]" />
                Intelligent Automation
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm sm:p-7">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-200">IT Operations</p>
                  <h2
                    className="mt-1 text-xl font-semibold"
                    style={{ color: "var(--color-white)" }}
                  >
                    A smarter way to manage IT
                  </h2>
                </div>
                <div className="rounded-xl bg-cyan-400/15 p-3 text-cyan-300">
                  <CloudCog size={27} />
                </div>
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: MonitorCheck,
                    title: "Infrastructure Monitoring",
                    sub: "Visibility across your IT environment",
                  },
                  {
                    icon: Headset,
                    title: "IT Support & Service Desk",
                    sub: "Structured support for your employees",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Security & Maintenance",
                    sub: "Consistent care for your IT environment",
                  },
                  {
                    icon: Bot,
                    title: "AI & Process Automation",
                    sub: "Smarter, streamlined IT workflows",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <div className="rounded-xl bg-cyan-400/15 p-3 text-cyan-300">
                      <item.icon size={22} />
                    </div>
                    <div>
                      <h3
                        className="font-semibold text-white"
                        style={{ color: "var(--color-white)" }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-blue-200">{item.sub}</p>
                    </div>
                    <CheckCircle2
                      size={19}
                      className="ml-auto shrink-0 text-cyan-300"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-5">
                <div className="flex items-center gap-3">
                  <Sparkles className="text-cyan-300" size={22} />
                  <div>
                    <p className="font-semibold text-white">
                      From Reactive to Proactive
                    </p>
                    <p className="mt-1 text-sm text-blue-100">
                      Better visibility. Smarter operations. Fewer surprises.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Overview</span>
            <h2 className="heading-2 mt-4">
              IT Should Work for Your Business,
              <span className="text-[var(--color-teal-dark)]">
                {" "}
                Not Against It.
              </span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Managing IT takes more than fixing computers and responding to
              support tickets. It requires continuous attention, structured
              processes, skilled people, and a clear understanding of business
              priorities.
            </p>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="rounded-3xl bg-[#f2f9fc] p-8 sm:p-10">
              <div className="mb-6 inline-flex rounded-2xl bg-white p-4 text-[var(--color-teal-dark)] shadow-sm">
                <Laptop size={32} />
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-navy-deep)]">
                More Than IT Support.
                <br />A Technology Partner.
              </h3>
              <p className="mt-5 leading-relaxed text-slate-600">
                InversEra helps businesses take control of their IT operations
                through a combination of technical expertise, proactive
                maintenance, service management, and automation.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                Whether you need ongoing IT support, assistance managing
                infrastructure, or help optimising your service desk, we work
                alongside your team to create a more dependable technology
                environment.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[var(--color-navy-deep)]">
                  What does this mean for your business?
                </h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  It means having the right people and processes looking after
                  your technology, so your employees can focus on their work and
                  your business can focus on growth.
                </p>
              </div>

              {[
                "Less time spent dealing with recurring IT issues",
                "Better visibility into IT assets and infrastructure",
                "More structured support and service delivery",
                "Improved operational efficiency through automation",
                "Flexible access to skilled IT professionals",
              ].map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-[var(--color-teal-dark)]"
                  />
                  <p className="text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="section section--tint">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Our Capabilities</span>
            <h2 className="heading-2 mt-4">
              Complete IT Management.
              <span className="text-[var(--color-teal-dark)]">
                {" "}
                One Connected Approach.
              </span>
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              From day-to-day user support to infrastructure maintenance, our
              managed IT capabilities help keep your business technology
              organised, supported, and performing effectively.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {capabilities.map((item, index) => (
              <article
                key={item.title}
                className="card group rounded-3xl border border-slate-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="rounded-2xl bg-[#e8f7fa] p-4 text-[var(--color-teal-dark)] transition group-hover:bg-[var(--color-teal)] group-hover:text-white">
                    <item.icon size={27} />
                  </div>
                  <span className="text-4xl font-bold text-slate-100">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[var(--color-navy-deep)]">
                  {item.title}
                </h3>
                <p className="mt-4 leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-[var(--color-teal-dark)]"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ITSM, AI AND RPA */}
      <section className="section">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <span className="eyebrow">ITSM, AI & RPA Solutions</span>
              <h2 className="heading-2 mt-4">
                Make IT Operations
                <span className="text-[var(--color-teal-dark)]"> Smarter.</span>
              </h2>
              <p className="mt-6 leading-relaxed text-slate-600">
                Modern IT management is not just about maintaining
                infrastructure. It is also about improving how services are
                delivered.
              </p>
              <p className="mt-4 leading-relaxed text-slate-600">
                InversEra helps organisations explore ITSM frameworks,
                AI-enabled support capabilities, and robotic process automation
                to simplify workflows and improve service delivery.
              </p>

              <div className="mt-8 rounded-2xl border-l-4 border-[var(--color-teal)] bg-[#f2f9fc] p-5">
                <p className="font-semibold text-[var(--color-navy-deep)]">
                  Move beyond repetitive IT tasks.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Create more time for your people to focus on meaningful work,
                  service quality, and business improvement.
                </p>
              </div>
            </div>

            <div className="grid gap-5">
              {automationServices.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[var(--color-teal)]/50 hover:shadow-lg sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 rounded-xl bg-[#e8f7fa] p-3 text-[var(--color-teal-dark)]">
                      <item.icon size={25} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[var(--color-navy-deep)]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {item.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-[var(--color-teal-dark)]"
                        />
                        {point}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY APPROACH */}
      <section className="section section--tint">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Our Approach</span>
            <h2 className="heading-2 mt-4">
              A Structured Approach to
              <span className="text-[var(--color-teal-dark)]"> Better IT.</span>
            </h2>
            <p className="mt-5 text-slate-600">
              We work with you to understand your environment, establish the
              right support model, and continuously improve how IT services are
              delivered.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((step) => (
              <article
                key={step.number}
                className="relative rounded-2xl border border-slate-100 bg-white p-7 shadow-sm"
              >
                <span className="text-4xl font-bold text-[#b5e8ec]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-bold text-[var(--color-navy-deep)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY INVERSERA */}
      <section className="section section--navy text-white">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Why InversEra</span>
            <h2
              className="heading-2 mt-4 text-white"
              style={{ color: "var(--color-white)" }}
            >
              IT Management Built Around
              <span className="text-[#26c5d0]"> Your Business.</span>
            </h2>
            <p className="mt-5 leading-relaxed text-blue-100">
              We combine technical expertise, practical thinking, and a
              people-first approach to help businesses manage IT with greater
              confidence.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.06] p-7 transition hover:bg-white/[0.10]"
              >
                <div className="mb-5 inline-flex rounded-xl bg-cyan-400/15 p-3 text-[#26c5d0]">
                  <item.icon size={25} />
                </div>
                <h3
                  className="text-lg font-bold text-white"
                  style={{ color: "var(--color-white)" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-100">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-cyan-300/20 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 p-8 text-center sm:p-12">
            <h3
              className="text-2xl font-bold sm:text-3xl"
              style={{ color: "var(--color-white)" }}
            >
              We Don't Just Fix Problems.
              <span className="block text-[#26c5d0]">
                We Work to Prevent Them.
              </span>
            </h3>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-blue-100">
              Our philosophy is simple: reliable IT comes from proactive
              thinking, consistent care, and people who genuinely understand
              your business.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-[#eaf8fb] px-7 py-14 text-center sm:px-12 sm:py-16">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-200/40 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />

            <div className="relative mx-auto max-w-3xl">
              <span className="eyebrow">Let's Talk Technology</span>
              <h2 className="heading-2 mt-4">
                Ready to Take Control of Your IT?
              </h2>
              <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-slate-600">
                Whether you need reliable IT support, infrastructure management,
                or smarter IT operations, let's explore how InversEra can help
                your business move forward.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary inline-flex items-center gap-2"
                >
                  Talk to Our Team
                  <ArrowRight size={18} />
                </a>

                <Link
                  href="/contact-us/"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#06244b]/20 px-6 py-3 font-semibold text-[var(--color-navy-deep)] transition hover:bg-white"
                >
                  Contact Us
                  <ArrowRight size={18} />
                </Link>
              </div>

              <p className="mt-6 text-sm text-slate-500">
                Tell us about your IT challenges. Let's find a smarter way
                forward.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
