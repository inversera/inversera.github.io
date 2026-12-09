import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Insurance Technology Solutions",
  description:
    "Modernize insurance operations with digital-first solutions, core application development, customer experience, cloud migration, AI-enabled workflows and quality engineering.",
  alternates: {
    canonical: "/industries/insurance",
  },
  openGraph: {
    title: "Insurance Technology Solutions | InversEra",
    description:
      "Helping life and general insurers improve operational efficiency and customer experience through digital technology.",
    url: "/industries/insurance",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - Industries",
      },
    ],
  },
};

type IconName = "digital" | "testing" | "experience" | "ai";

function LineIcon({
  name,
  className = "h-7 w-7",
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  const paths: Record<IconName, ReactNode> = {
    digital: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4M7 8h10M7 12h5" />
        <circle cx="17" cy="12" r="1" />
      </>
    ),
    testing: (
      <>
        <path d="M9 3h6M10 3v6l-5.2 8.7A2.2 2.2 0 0 0 6.7 21h10.6a2.2 2.2 0 0 0 1.9-3.3L14 9V3" />
        <path d="M8 15h8M10 18h4" />
      </>
    ),
    experience: (
      <>
        <path d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />
        <path d="m8.5 11.5 2.2 2.2 4.8-4.8" />
      </>
    ),
    ai: (
      <>
        <rect x="4" y="7" width="16" height="13" rx="2" />
        <path d="M9 7V4h6v3M8 12h.01M16 12h.01M9 16h6M2 11v5M22 11v5" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

const capabilities: {
  number: string;
  icon: IconName;
  title: string;
  description: string;
  detail: string;
}[] = [
  {
    number: "01",
    icon: "digital",
    title: "Digital-first operations",
    description:
      "Transform operations through omnichannel solutions, self-service portals and custom-built applications.",
    detail: "Connected journeys. More agile operations.",
  },
  {
    number: "02",
    icon: "testing",
    title: "End-to-end testing",
    description:
      "Improve the overall quality, reliability and performance of insurance systems and business processes.",
    detail: "Quality built into every release.",
  },
  {
    number: "03",
    icon: "experience",
    title: "CX-driven underwriting & claims",
    description:
      "Build trust and loyalty through more intuitive experiences across underwriting and claims management.",
    detail: "Simpler interactions for policyholders.",
  },
  {
    number: "04",
    icon: "ai",
    title: "AI in insurance",
    description:
      "Use AI-enabled service workflows and defined ticket optimization to reduce ITSM effort and improve operational ROI.",
    detail: "Smarter service operations and automation.",
  },
];

const services = [
  {
    number: "01",
    title: "Core application development",
    description:
      "Build, enhance and maintain core insurance applications aligned with business workflows and customer needs.",
  },
  {
    number: "02",
    title: "Customer experience",
    description:
      "Design and implement customer experience strategies tailored to insurer goals and policyholder journeys.",
  },
  {
    number: "03",
    title: "Cloud migration",
    description:
      "Move applications and operations towards scalable cloud environments to support efficiency and cost optimization.",
  },
  {
    number: "04",
    title: "Application support",
    description:
      "Support business-critical applications with a focus on reliability, continuity and operational performance.",
  },
  {
    number: "05",
    title: "Testing & quality assurance",
    description:
      "Strengthen system quality and process reliability through structured, end-to-end testing.",
  },
];

const domainAreas = [
  {
    title: "General insurance",
    description: "Home, personal, car and travel insurance.",
  },
  {
    title: "Life & group insurance",
    description: "Technology support for life and group insurance business.",
  },
  {
    title: "Claims processing",
    description:
      "Solutions supporting efficient claims workflows and processing.",
  },
  {
    title: "Back-office applications",
    description:
      "Applications that support insurance administration and operations.",
  },
];

const technologyAreas = [
  {
    label: "AS2",
    title: "Policy Asia System",
    description: "For general insurance business.",
  },
  {
    label: "AS3",
    title: "Life Asia System",
    description: "For life insurance business.",
  },
  {
    label: "Frontend",
    title: "Application technologies",
    description: "React JS, Node JS and Java.",
  },
  {
    label: "Backend",
    title: "Database technology",
    description: "Oracle.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className={`eyebrow ${light ? "eyebrow--light" : "eyebrow--accent"}`}>
        {eyebrow}
      </p>
      <h2 className="heading-2 heading--wide">{title}</h2>
      {description ? (
        <p className={`section-intro ${light ? "text-white/75" : ""}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function InsuranceIndustryPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative isolate bg-[linear-gradient(115deg,#f4fbfd_0%,#ffffff_53%,#e8f8fa_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-32 h-[28rem] w-[28rem] rounded-full border-[1px] border-[#0aa6b5]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 h-[22rem] w-[22rem] rounded-full border-[1px] border-[#0aa6b5]/15"
        />
        <div className="home-section__inner relative grid items-center gap-12 py-16 md:py-20 lg:min-h-[570px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow--accent">
              INSURANCE TECHNOLOGY SOLUTIONS
            </p>
            <h1 className="heading-1 !max-w-[13ch]">
              Transforming Insurance Through{" "}
              <span className="text-accent">Digital Innovation</span>
            </h1>
            <p className="lead mt-6">
              Helping life and general insurers modernize operations, improve
              customer experiences and unlock the potential of digital
              technologies.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact-us/" className="btn btn-primary btn--large">
                Talk to our team <span aria-hidden="true">→</span>
              </Link>
              <a href="#capabilities" className="btn btn-secondary btn--large">
                Explore our capabilities
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#526b8b]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#0aa6b5]" />
                General insurance
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#0aa6b5]" />
                Life & group insurance
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#0aa6b5]" />
                Digital transformation
              </span>
            </div>
          </div>

          {/* Lightweight CSS-built visual: no additional image or client JS required. */}
          <div className="relative mx-auto w-full max-w-[560px] py-5">
            <div className="absolute inset-8 rounded-[2.5rem] bg-[#0aa6b5]/10 blur-2xl" />
            <div className="relative rounded-[2rem] border border-[#d7e7f0] bg-white/90 p-5 shadow-[0_24px_70px_rgba(11,46,99,0.12)] sm:p-7">
              <div className="flex items-center justify-between border-b border-[#e5eff4] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#078b9b]">
                    Insurance operations
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-[#0b2e63]">
                    Connected by technology
                  </p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#dff7fa] text-[#078b9b]">
                  <LineIcon name="digital" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 py-5">
                {[
                  ["Policy", "Digital journeys"],
                  ["Claims", "Faster workflows"],
                  ["Experience", "Customer-focused"],
                  ["Insights", "AI-enabled"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-[#e1edf2] bg-[#f7fbfd] p-4"
                  >
                    <span className="mb-3 block h-1.5 w-9 rounded-full bg-[#0aa6b5]" />
                    <p className="text-sm font-bold text-[#0b2e63]">{label}</p>
                    <p className="mt-1 text-xs text-[#6f829b]">{value}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl bg-[#0b2e63] p-5 text-white">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a9eef2]">
                      The transformation
                    </p>
                    <p className="mt-1 text-lg font-bold">
                      From complex processes to connected experiences
                    </p>
                  </div>
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 text-[#26c5d0]">
                    <LineIcon name="experience" />
                  </div>
                </div>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-2/3 rounded-full bg-[#26c5d0]" />
                </div>
                <p className="mt-2 text-right text-[11px] text-white/60">
                  Digital enablement across the value chain
                </p>
              </div>
            </div>
            <div className="absolute -bottom-1 -left-2 hidden rounded-xl border border-[#d7e7f0] bg-white px-4 py-3 shadow-lg sm:block">
              <p className="text-xs font-bold text-[#0b2e63]">Customer first</p>
              <p className="text-[11px] text-[#6f829b]">
                Designed around people
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section">
        <div className="container grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="eyebrow eyebrow--accent">THE INDUSTRY IS CHANGING</p>
            <h2 className="heading-2">
              A new era for <span className="text-accent">insurance</span>
            </h2>
          </div>
          <div className="space-y-5 text-[1.02rem] leading-8 text-[#526b8b]">
            <p>
              Both general and life insurance industries are facing a wave of
              new digital technologies. Traditional insurance companies are
              under growing pressure to adapt to a rapidly changing market that
              values agility and technology adoption.
            </p>
            <p>
              Inefficiencies across the traditional insurance value chain and an
              excessive dependence on manual processes can make innovation
              difficult and insurance products expensive. InsurTech companies
              have been at the forefront of this shift, using technology to
              streamline insurance processes and enable more innovative
              products.
            </p>
            <p>
              The adoption of digital technologies is helping make insurance
              more efficient, transparent and customer-centric — creating better
              experiences and outcomes for consumers.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="section section--tint scroll-mt-20">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE ENABLE"
            title={
              <>
                Building the next generation of{" "}
                <span className="text-accent">insurance operations</span>
              </>
            }
            description="We help insurers respond to changing expectations with connected operations, reliable systems and customer-focused digital experiences."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {capabilities.map((item) => (
              <article
                key={item.number}
                className="card card--interactive flex min-h-[285px] flex-col bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="icon-bubble">
                    <LineIcon name={item.icon} />
                  </span>
                  <span className="text-sm font-bold tracking-widest text-[#9bb0c2]">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-6">{item.title}</h3>
                <p className="small-copy mt-1">{item.description}</p>
                <p className="mt-auto border-t border-[#e2edf2] pt-4 text-xs font-bold text-[#078b9b]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Digital services */}
      <section className="section">
        <div className="container">
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow eyebrow--accent">DIGITAL SERVICES</p>
              <h2 className="heading-2 heading--compact">
                Technology solutions built around the{" "}
                <span className="text-accent">modern insurer</span>
              </h2>
              <p className="section-intro mt-5">
                We collaborate closely with customers across the insurance
                industry to help them meet today&apos;s challenges while
                preparing for what&apos;s ahead.
              </p>
              <p className="mt-5 leading-7 text-[#526b8b]">
                Our focus is to help insurance companies unlock the potential of
                digital technologies, make end customers the pivot of their
                businesses, and aim for growth and operational excellence.
              </p>
              <Link href="/contact-us/" className="btn btn-primary mt-6">
                Discuss your requirements <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="divide-y divide-[#d7e7f0] border-y border-[#d7e7f0]">
              {services.map((service) => (
                <article
                  key={service.number}
                  className="grid gap-3 py-6 sm:grid-cols-[56px_1fr]"
                >
                  <span className="pt-1 text-sm font-extrabold tracking-widest text-[#0aa6b5]">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="heading-3">{service.title}</h3>
                    <p className="mb-0 mt-2 max-w-2xl leading-7 text-[#526b8b]">
                      {service.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Domain expertise */}
      <section className="section section--tint">
        <div className="container">
          <SectionHeading
            eyebrow="INSURANCE EXPERTISE"
            title={
              <>
                Domain knowledge across the{" "}
                <span className="text-accent">insurance value chain</span>
              </>
            }
            description="Our experience spans key insurance business areas, from policy administration to claims and back-office operations."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {domainAreas.map((area, index) => (
              <article key={area.title} className="card card--plain">
                <span className="mb-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#dff7fa] text-sm font-extrabold text-[#078b9b]">
                  0{index + 1}
                </span>
                <h3>{area.title}</h3>
                <p className="small-copy mt-2">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technology expertise */}
      <section className="section section--navy">
        <div className="container">
          <SectionHeading
            eyebrow="TECHNOLOGY EXPERTISE"
            title={
              <>
                Platforms and technologies that{" "}
                <span className="text-accent">power insurance</span>
              </>
            }
            description="We bring together insurance platform knowledge and application development technologies to support business-critical systems."
            light
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {technologyAreas.map((item) => (
              <article
                key={item.label}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-colors hover:bg-white/[0.1]"
              >
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-[#26c5d0]">
                  {item.label}
                </p>
                <h3 className="text-xl font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mb-0 mt-3 text-sm leading-6 text-white/70">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-7 max-w-3xl text-sm leading-6 text-white/55">
            Technology and platform references are presented as supplied and can
            be expanded with specific versions, implementation experience or
            case studies as those details become available.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="section section--compact">
        <div className="container">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(110deg,#0b2e63_0%,#123f75_65%,#087f91_100%)] px-6 py-12 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10"
            />
            <div className="relative max-w-2xl">
              <p className="eyebrow eyebrow--light">LET&apos;S MOVE FORWARD</p>
              <h2 className="heading-2 !text-white">
                Ready to modernize your{" "}
                <span className="text-[#26c5d0]">insurance operations?</span>
              </h2>
              <p className="mb-0 mt-4 max-w-xl leading-7 text-white/75">
                Let&apos;s explore how digital services, application expertise
                and customer-focused technology can support your next step.
              </p>
            </div>
            <div className="relative mt-8 shrink-0 lg:mt-0">
              <Link
                href="/contact-us/"
                className="btn btn-accent btn--large !bg-[#0aa6b5] !text-white"
              >
                Connect with InversEra <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
