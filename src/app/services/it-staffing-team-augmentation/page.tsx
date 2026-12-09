import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Clock3,
  Code2,
  Globe2,
  Handshake,
  Lightbulb,
  MessageCircle,
  Network,
  ShieldCheck,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

export const metadata = {
  title: "IT Staffing & Team Augmentation | InversEra",
  description:
    "Build stronger teams with InversEra's industry-aware IT staffing and team augmentation services. Access business-aligned technology professionals, domain specialists, and flexible onshore and offshore talent.",
  keywords: [
    "IT Staffing",
    "IT Staff Augmentation",
    "Team Augmentation",
    "BFSI Staffing",
    "Technology Consulting",
    "Offshore IT Staffing",
    "Onshore IT Staffing",
  ],
  alternates: {
    canonical: "/services/it-staffing-team-augmentation/",
  },
  openGraph: {
    title: "IT Staffing & Team Augmentation | InversEra",
    description:
      "Build high-performing technology teams with InversEra. Access skilled IT professionals, software engineers, and developers through flexible staffing and team augmentation solutions.",
    url: "https://inversera.com/services/it-staffing-team-augmentation/",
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

const expertise = [
  {
    number: "01",
    title: "BFSI",
    subtitle: "Banking, Financial Services & Insurance",
    description:
      "Access vetted specialists who speak both business and technology. We understand the importance of translating complex banking, insurance, and regulatory requirements into agile, secure, and scalable digital solutions.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85",
    tags: ["Banking", "Financial Services", "Insurance", "Compliance"],
    href: "/industries/bfsi",
    linkLabel: "Explore BFSI expertise",
  },
  {
    number: "02",
    title: "Marketing & Communication",
    subtitle: "People who understand customers and brands",
    description:
      "A blend of brand builders, digital specialists, and commercial marketers driven by deep customer insights. We connect organisations with professionals who can turn market understanding into meaningful engagement and sustainable growth.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=85",
    tags: [
      "Brand Strategy",
      "Digital Marketing",
      "Communication",
      "Customer Insights",
    ],
  },
  {
    number: "03",
    title: "Sales & Revenue Officers",
    subtitle: "Talent aligned with your growth objectives",
    description:
      "High-performing sales leaders, account executives, and business development specialists, carefully matched by our team to align with your market, sales cycle, customer profile, and revenue targets.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=85",
    tags: [
      "Sales Leadership",
      "Account Management",
      "Business Development",
      "Revenue Growth",
    ],
  },
  {
    number: "04",
    title: "Technology Consultants",
    subtitle: "Technical expertise that delivers business outcomes",
    description:
      "From core application development to AI, automation, infrastructure, and security, we connect you with professionals who understand the technology landscape and the operational realities behind it.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000&q=85",
    tags: [
      "Application Development",
      "AI & RPA",
      "Cloud & Database",
      "Infrastructure & Security",
    ],
  },
];

const principles = [
  {
    icon: Building2,
    title: "Industry before resumes",
    description:
      "We first understand your industry, business environment, and operational expectations. Technical skills matter, but context makes those skills valuable.",
  },
  {
    icon: Target,
    title: "Business-aligned talent",
    description:
      "We look beyond job descriptions to understand what success actually means for your business, your customers, and your teams.",
  },
  {
    icon: Zap,
    title: "Faster turnaround",
    description:
      "We value your time. Our approach reduces unnecessary approval layers and focuses on getting the right expertise engaged without avoidable delays.",
  },
  {
    icon: MessageCircle,
    title: "No-jargon communication",
    description:
      "We communicate in clear, practical language. Whether speaking with a business owner or a technology leader, we make the complex understandable.",
  },
];

const capabilities = [
  {
    icon: Code2,
    title: "Application Development",
    items: [
      "Frontend & Backend",
      "Full-stack Development",
      "Enterprise Applications",
    ],
  },
  {
    icon: Workflow,
    title: "AI & Automation",
    items: [
      "AI-certified Professionals",
      "RPA Specialists",
      "Process Automation",
    ],
  },
  {
    icon: Globe2,
    title: "Cloud & Infrastructure",
    items: [
      "Cloud Consultants",
      "Infrastructure Management",
      "DevOps & Support",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Data & Security",
    items: [
      "Database Specialists",
      "Information Security",
      "Managed Support Teams",
    ],
  },
];

const engagementModels = [
  {
    icon: Users,
    title: "Dedicated Team Augmentation",
    description:
      "Extend your existing team with dedicated professionals who work alongside your people, follow your processes, and contribute to your goals.",
  },
  {
    icon: Globe2,
    title: "Onshore & Offshore Staffing",
    description:
      "Choose the engagement model that works for your business. Access expertise locally or leverage offshore resources for greater flexibility and cost efficiency.",
  },
  {
    icon: Clock3,
    title: "Flexible Resource Engagement",
    description:
      "Get the expertise you need without the overhead of building a permanent in-house team. Scale your resources according to your business requirements.",
  },
];

export default function ITStaffingPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative overflow-hidden bg-[#f0f9fc]">
        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full bg-[#0aa6b5]/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-32 h-[450px] w-[450px] rounded-full bg-[#0b2e63]/5 blur-3xl" />

        <div className="home-section__inner relative">
          <div className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="eyebrow eyebrow--accent">
                IT STAFFING & TEAM AUGMENTATION
              </p>

              <h1 className="heading-1 !max-w-[750px]">
                The right people.
                <span className="text-accent"> The right expertise.</span>
                The right impact.
              </h1>

              <p className="lead mt-6">
                Great technology outcomes begin with people who understand more
                than just technology. We bring together industry knowledge,
                business understanding, and technical expertise to help you
                build teams that make a real difference.
              </p>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#526b8b]">
                Whether you need a specialist, an extended technology team, or
                an entire offshore support function, InversEra helps you find
                the right fit without unnecessary complexity.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact-us/"
                  className="btn btn-primary btn--large"
                >
                  Let's Build Your Team <ArrowRight size={18} />
                </Link>

                <Link
                  href="#expertise"
                  className="btn btn-secondary btn--large"
                >
                  Explore Our Expertise
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-[#526b8b]">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Industry-aware talent
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Flexible engagement
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                  Business-first approach
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[28px] shadow-2xl shadow-[#0b2e63]/15">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=90"
                  alt="Professionals collaborating in a business team"
                  className="h-[380px] w-full object-cover md:h-[510px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#06244b]/90 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-9">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#65e2e5]">
                    THE INVERSERA DIFFERENCE
                  </p>
                  <h2 className="max-w-md text-2xl font-extrabold leading-tight text-white md:text-3xl">
                    We don't just fill positions. We strengthen businesses.
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-6 text-white/80">
                    Connecting business needs with people who know how to make
                    technology work.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-7 -left-5 hidden max-w-[235px] rounded-2xl border border-[#d7e7f0] bg-white p-5 shadow-xl md:block lg:-left-10">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff7fa] text-[#078b9b]">
                  <Handshake size={23} />
                </div>
                <p className="font-extrabold text-[#0b2e63]">Beyond a resume</p>
                <p className="mt-1 text-xs leading-5 text-[#526b8b]">
                  Business context. Industry knowledge. Technical capability.
                </p>
              </div>

              <div className="absolute -right-3 -top-5 hidden rounded-full border border-[#d7e7f0] bg-white px-5 py-3 text-sm font-bold text-[#0b2e63] shadow-lg sm:block">
                People + Purpose + Performance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          OUR PHILOSOPHY / STORY
      ====================================================== */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow eyebrow--accent">
                WHY WE APPROACH STAFFING DIFFERENTLY
              </p>

              <h2 className="heading-2 heading--wide">
                A resume tells you what someone knows.
                <span className="text-accent">
                  {" "}
                  Industry understanding tells you how they can help.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-[#526b8b]">
                The staffing industry often focuses on filling positions. But
                finding someone with the right keywords on a resume doesn't
                necessarily mean finding someone who understands your business.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                We have seen how organisations face higher costs, multiple
                levels of approvals, and delays when they need expertise the
                most. Meanwhile, the business waits.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                That is the experience we want to change. At InversEra, we
                believe the right talent should bring together two dimensions:
                what the technology requires and what the business actually
                needs.
              </p>

              <div className="mt-7 border-l-4 border-[#0aa6b5] bg-[#f0f9fc] p-5">
                <p className="text-lg font-bold leading-7 text-[#0b2e63]">
                  "We don't just fix broken computers; we prevent the disaster
                  before it happens."
                </p>
                <p className="mt-2 text-sm text-[#526b8b]">
                  This is how we think about IT. And it is how we think about
                  bringing the right people into your business.
                </p>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1100&q=85"
                alt="Team members working together on a business challenge"
                className="h-[420px] w-full rounded-3xl object-cover md:h-[500px]"
              />

              <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-[#d7e7f0] bg-white p-6 shadow-xl md:left-auto md:right-[-20px] md:max-w-[290px]">
                <p className="text-sm font-bold uppercase tracking-wider text-[#078b9b]">
                  OUR BELIEF
                </p>
                <p className="mt-2 text-xl font-extrabold leading-snug text-[#0b2e63]">
                  Your time is valuable. The right expertise should never be
                  unnecessarily delayed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          INDUSTRY EXPERTISE
      ====================================================== */}
      <section id="expertise" className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--accent">INDUSTRY EXPERTISE</p>

            <h2 className="heading-2 heading--wide">
              We understand the industry behind the job.
            </h2>

            <p className="section-intro">
              InversEra brings industry expertise to every staffing engagement.
              Because technology and business must be understood together when
              identifying the right talent for our customers.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {expertise.map((item) => (
              <article
                key={item.number}
                className="group overflow-hidden rounded-2xl border border-[#d7e7f0] bg-white shadow-[0_8px_28px_rgba(11,46,99,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={`${item.title} industry expertise`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06244b]/85 via-[#06244b]/10 to-transparent" />

                  <div className="absolute bottom-5 left-6 right-6">
                    <span className="text-xs font-bold tracking-[0.18em] text-[#65e2e5]">
                      INDUSTRY {item.number}
                    </span>
                    <h3 className="mt-1 text-2xl font-extrabold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 md:p-7">
                  <p className="mb-3 text-sm font-bold text-[#078b9b]">
                    {item.subtitle}
                  </p>

                  <p className="text-sm leading-7 text-[#526b8b]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#d7e7f0] bg-[#f5fbfd] px-3 py-1.5 text-xs font-semibold text-[#18365f]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.href && (
                    <Link
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#078b9b] transition-colors hover:text-[#0b2e63]"
                    >
                      {item.linkLabel}
                      <ArrowUpRight size={17} />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGY SKILLS
      ====================================================== */}
      <section className="section">
        <div className="container">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="eyebrow eyebrow--accent">TECHNOLOGY CAPABILITIES</p>

            <h2 className="heading-2">
              Expertise across the technology landscape.
            </h2>

            <p className="section-intro mx-auto">
              From building core applications to keeping complex technology
              environments running, we connect you with specialists across the
              technology lifecycle.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((capability) => {
              const Icon = capability.icon;

              return (
                <div
                  key={capability.title}
                  className="rounded-2xl border border-[#d7e7f0] bg-white p-6 shadow-[0_8px_28px_rgba(11,46,99,0.05)] transition-all hover:-translate-y-1 hover:border-[#0aa6b5]/50 hover:shadow-lg"
                >
                  <div className="icon-bubble mb-5">
                    <Icon size={24} />
                  </div>

                  <h3 className="heading-3 mb-4">{capability.title}</h3>

                  <ul className="space-y-3">
                    {capability.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm leading-6 text-[#526b8b]"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-1 shrink-0 text-[#0aa6b5]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW WE THINK
      ====================================================== */}
      <section className="section section--navy">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--light">OUR WORKING PHILOSOPHY</p>

            <h2 className="heading-2 heading--wide">
              Staffing is not just about matching skills.
              <span className="text-accent">
                {" "}
                It is about understanding outcomes.
              </span>
            </h2>

            <p className="section-intro">
              Every engagement starts with a simple question: What does your
              business actually need to achieve? Our approach is built around
              finding the answer.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-all hover:bg-white/[0.10]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0aa6b5]/20 text-[#55d9df]">
                    <Icon size={25} />
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-white">
                    {principle.title}
                  </h3>

                  <p className="text-sm leading-7 text-white/70">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          ENGAGEMENT MODELS
      ====================================================== */}
      <section className="section section--tint">
        <div className="container">
          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="eyebrow eyebrow--accent">FLEXIBLE ENGAGEMENT</p>

              <h2 className="heading-2">
                Your team. Your model. Your way of working.
              </h2>

              <p className="mt-5 leading-8 text-[#526b8b]">
                Not every business needs a permanent in-house team. Sometimes
                you need a specialist for a defined requirement. Sometimes you
                need an extended team working alongside your employees. And
                sometimes you need an entire technology support function.
              </p>

              <p className="mt-4 leading-8 text-[#526b8b]">
                InversEra gives you the flexibility to access the expertise you
                need, when you need it, without carrying unnecessary operational
                overhead.
              </p>

              <Link href="/contact-us/" className="btn btn-primary mt-7">
                Discuss Your Requirements
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="space-y-4">
              {engagementModels.map((model, index) => {
                const Icon = model.icon;

                return (
                  <div
                    key={model.title}
                    className="flex gap-5 rounded-2xl border border-[#d7e7f0] bg-white p-6 shadow-[0_8px_28px_rgba(11,46,99,0.04)]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dff7fa] text-[#078b9b]">
                      <Icon size={24} />
                    </div>

                    <div>
                      <span className="text-xs font-bold tracking-widest text-[#078b9b]">
                        MODEL 0{index + 1}
                      </span>

                      <h3 className="heading-3 mt-1 mb-2">{model.title}</h3>

                      <p className="text-sm leading-7 text-[#526b8b]">
                        {model.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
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
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1100&q=85"
                alt="Modern professional workspace"
                loading="lazy"
                className="h-[390px] w-full rounded-3xl object-cover md:h-[470px]"
              />

              <div className="absolute bottom-5 left-5 rounded-xl bg-[#0b2e63] p-5 text-white shadow-xl md:bottom-8 md:left-8">
                <p className="text-sm font-semibold text-[#65e2e5]">
                  THE INVERSERA PROMISE
                </p>
                <p className="mt-1 text-xl font-extrabold">
                  Expertise with purpose.
                </p>
              </div>
            </div>

            <div>
              <p className="eyebrow eyebrow--accent">
                WHY PARTNER WITH INVERSERA
              </p>

              <h2 className="heading-2">
                More than staffing. A partner invested in your outcomes.
              </h2>

              <p className="mt-5 leading-8 text-[#526b8b]">
                We established InversEra with a strategic vision to transform
                the software services landscape by combining next-generation
                technology with the right expertise. We bring that same thinking
                into every staffing engagement.
              </p>

              <div className="mt-8 space-y-6">
                {[
                  {
                    title: "Value over unnecessary overhead",
                    description:
                      "Flexible pricing and engagement models designed around your actual requirements.",
                  },
                  {
                    title: "Expertise that keeps evolving",
                    description:
                      "Access professionals who stay aligned with changing technology and business needs.",
                  },
                  {
                    title: "A focus on your turnaround time",
                    description:
                      "We respect the urgency of business requirements and avoid unnecessary complexity.",
                  },
                  {
                    title: "One partner, multiple capabilities",
                    description:
                      "Bring together business, industry, and technical expertise through a single relationship.",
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
          FINAL CTA
      ====================================================== */}
      <section className="section section--navy relative overflow-hidden">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#0aa6b5]/15 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0aa6b5]/20 text-[#55d9df]">
              <BriefcaseBusiness size={28} />
            </div>

            <p className="eyebrow eyebrow--light">
              LET'S BUILD SOMETHING BETTER
            </p>

            <h2 className="heading-2">
              Looking for the right expertise to move your business forward?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/75">
              Tell us what you are trying to achieve. We will help you
              understand the expertise, engagement model, and team structure
              that can make it happen.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link href="/contact-us/" className="btn btn-accent btn--large">
                Talk to Our Team <ArrowRight size={18} />
              </Link>

              <a
                href="mailto:sheetal@inversera.com"
                className="btn btn-secondary btn--large"
              >
                Email Us
              </a>
            </div>

            <p className="mt-7 text-sm text-white/55">
              Business understanding first. The right people next. Better
              outcomes always.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
