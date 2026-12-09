import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  Clock3,
  Handshake,
  TrendingUp,
  MessageCircle,
  Cloud,
  Target,
  CheckCircle2,
  Network,
  Lightbulb,
  Wallet,
  Headset,
  Workflow,
  Globe2,
  SearchCheck,
  Zap,
  Building2,
  RefreshCw,
  HeartHandshake,
  BadgeCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Why InversEra | A Better Way to Work with Technology",
  description:
    "Discover why businesses choose InversEra for proactive IT, flexible technology talent, cloud expertise and accountable global delivery.",
  alternates: {
    canonical: "/why-us/",
  },
  openGraph: {
    title: "Why InversEra | A Better Way to Work with Technology",
    description:
      "Discover why businesses choose InversEra for proactive IT, flexible technology talent, cloud expertise and accountable global delivery.",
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

const differentiators = [
  {
    number: "01",
    icon: ShieldCheck,
    title: "Prevention Over Firefighting",
    description:
      "We believe good IT is often invisible. Rather than waiting for systems to fail, we focus on proactive oversight, monitoring and security practices that help identify problems before they disrupt your business.",
    highlight: "Stay ahead of problems.",
    points: [
      "Proactive system monitoring",
      "Preventive maintenance and oversight",
      "Security-focused IT operations",
    ],
  },
  {
    number: "02",
    icon: Users,
    title: "The Right Experts, Without the Wait",
    description:
      "Finding and hiring specialised technology talent takes time. We connect you with relevant subject matter experts through flexible staffing and delivery models, helping you move forward without lengthy recruitment cycles.",
    highlight: "Expertise when it matters.",
    points: [
      "On-demand technical specialists",
      "Dedicated developers and engineering teams",
      "Flexible team augmentation",
    ],
  },
  {
    number: "03",
    icon: Globe2,
    title: "Local Accountability. Global Expertise.",
    description:
      "You shouldn't have to choose between expensive local resources and distant offshore delivery. Our hybrid model combines Singapore-based leadership and accountability with scalable global engineering capabilities.",
    highlight: "One team. Connected delivery.",
    points: [
      "Local business communication",
      "Flexible onshore and offshore delivery",
      "Scalable technical capabilities",
    ],
  },
  {
    number: "04",
    icon: Wallet,
    title: "Technology That Respects Your Budget",
    description:
      "Building and maintaining an entire in-house IT department isn't always practical. Our flexible engagement models help you access the right skills and services without carrying unnecessary fixed overhead.",
    highlight: "Pay for what you need.",
    points: [
      "Flexible service arrangements",
      "Predictable engagement structures",
      "Reduced recruitment and infrastructure overhead",
    ],
  },
  {
    number: "05",
    icon: MessageCircle,
    title: "Technology Without the Jargon",
    description:
      "You shouldn't need to be a technology expert to work with one. We explain what is happening, why it matters and what needs to happen next in clear, straightforward business language.",
    highlight: "Clear conversations. No confusion.",
    points: [
      "Straightforward communication",
      "Transparent recommendations",
      "Direct access to relevant experts",
    ],
  },
  {
    number: "06",
    icon: Handshake,
    title: "Partnership Over Transactions",
    description:
      "We want to understand your business beyond a support ticket or project brief. Our approach is built around ownership, meaningful relationships and solutions that support your wider business objectives.",
    highlight: "Your progress is our priority.",
    points: [
      "Business-first thinking",
      "Clear ownership and accountability",
      "Long-term technology partnership",
    ],
  },
];

const values = [
  {
    icon: SearchCheck,
    title: "Understand Before We Recommend",
    description:
      "We start by listening to your business challenges, priorities and constraints. The right solution begins with understanding the actual problem.",
  },
  {
    icon: Zap,
    title: "Bring Expertise, Not More Layers",
    description:
      "We connect the right subject matter experts to the problem, reducing avoidable approval cycles and communication gaps.",
  },
  {
    icon: BadgeCheck,
    title: "Take Ownership",
    description:
      "We value clear responsibilities, transparent communication and timely follow-through throughout onboarding and delivery.",
  },
  {
    icon: TrendingUp,
    title: "Measure Success by Your Progress",
    description:
      "Our work should make a meaningful difference to operational efficiency, technology reliability and business growth.",
  },
];

const engagementModels = [
  {
    icon: Users,
    title: "Individual Experts",
    subtitle: "Staff Augmentation",
    description:
      "Add specialised professionals to your existing team when you need specific skills or additional capacity.",
  },
  {
    icon: Network,
    title: "Dedicated Teams",
    subtitle: "Extended Engineering",
    description:
      "Build a dedicated offshore engineering team aligned with your technology roadmap and delivery requirements.",
  },
  {
    icon: Target,
    title: "Managed Outcomes",
    subtitle: "Projects & Managed Services",
    description:
      "Engage our team to take responsibility for defined projects, technology operations and ongoing support.",
  },
];

const journey = [
  {
    number: "01",
    title: "Listen",
    description:
      "Understand your business goals, existing challenges and expectations.",
  },
  {
    number: "02",
    title: "Align",
    description:
      "Identify the right expertise, engagement model and delivery approach.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Bring the right people together and execute with clear ownership.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Review outcomes, optimise operations and scale as your business evolves.",
  },
];

export default function WhyUsPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#f2f9fc]">
        <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#0aa6b5]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#0b2e63]/5 blur-3xl" />

        <div className="container relative z-10 grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow eyebrow--accent">THE INVERSERA DIFFERENCE</p>

            <h1 className="heading-1 !max-w-[760px]">
              Not Just Another IT Vendor.
              <span className="text-accent block">
                A Better Way to Work with Technology.
              </span>
            </h1>

            <p className="lead mt-6 max-w-xl">
              Technology partnerships should make business easier, not more
              complicated. We bring together the right people, proactive
              thinking and flexible delivery to help your business move forward
              with confidence.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact-us/" className="btn btn-primary btn--large">
                Let's Talk <ArrowRight size={18} />
              </Link>
              <Link href="/services" className="btn btn-secondary btn--large">
                Explore Our Services
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#526b8b]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                Proactive IT
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                Flexible Expertise
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-[#0aa6b5]" />
                Accountable Delivery
              </span>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute inset-8 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

            <div className="relative rounded-[28px] border border-[#d7e7f0] bg-white p-5 shadow-[0_20px_70px_rgba(11,46,99,0.10)] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#e6eef3] pb-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.15em] text-[#078b9b]">
                    THE INVERSERA APPROACH
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-[#0b2e63]">
                    Technology, reimagined.
                  </p>
                </div>
                <div className="rounded-full bg-[#dff7fa] p-3 text-[#078b9b]">
                  <Workflow size={26} />
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <div className="rounded-2xl border border-[#f15b46]/15 bg-[#fff8f6] p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#fce6df] p-3 text-[#dc684f]">
                      <RefreshCw size={23} />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#b85d48]">
                        TRADITIONAL APPROACH
                      </p>
                      <p className="font-bold text-[#18365f]">React & Repair</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#526b8b]">
                    Wait for something to break. Respond to disruption. Manage
                    unexpected costs.
                  </p>
                </div>

                <div className="flex justify-center">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0aa6b5] text-white shadow-md">
                    <ArrowRight size={18} className="rotate-90" />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#0aa6b5]/25 bg-[#effbfc] p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#d4f4f5] p-3 text-[#078b9b]">
                      <ShieldCheck size={23} />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#078b9b]">
                        THE INVERSERA WAY
                      </p>
                      <p className="font-bold text-[#0b2e63]">
                        Predict & Prevent
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-[#526b8b]">
                    Monitor proactively. Bring in the right experts. Keep your
                    business moving.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[#e6eef3] pt-5 text-center">
                <div>
                  <ShieldCheck className="mx-auto text-[#0aa6b5]" size={21} />
                  <p className="mt-2 text-xs font-bold text-[#18365f]">
                    Prevention
                  </p>
                </div>
                <div>
                  <Users className="mx-auto text-[#0aa6b5]" size={21} />
                  <p className="mt-2 text-xs font-bold text-[#18365f]">
                    Expertise
                  </p>
                </div>
                <div>
                  <Handshake className="mx-auto text-[#0aa6b5]" size={21} />
                  <p className="mt-2 text-xs font-bold text-[#18365f]">
                    Partnership
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 top-12 hidden rounded-xl border border-[#d7e7f0] bg-white p-3 shadow-lg sm:block">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0b2e63]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
                Business-first thinking
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POSITIONING STATEMENT */}
      <section className="section--compact">
        <div className="container">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow eyebrow--accent">OUR BELIEF</p>
            <h2 className="heading-2">
              Your business deserves more than
              <span className="text-accent"> a ticket number.</span>
            </h2>
            <p className="section-intro mx-auto mt-5">
              We believe technology should be an enabler of business progress,
              not another operational burden. That means understanding your
              challenges, bringing the right expertise and taking responsibility
              for what happens next.
            </p>
          </div>
        </div>
      </section>

      {/* SIX DIFFERENTIATORS */}
      <section className="section section--tint">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--accent">WHY BUSINESSES CHOOSE US</p>
            <h2 className="heading-2">
              Six Reasons to Think
              <span className="text-accent"> Differently About IT.</span>
            </h2>
            <p className="section-intro">
              We challenge the traditional IT services model by focusing on what
              matters most to your business: people, responsiveness,
              transparency and dependable outcomes.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="card card--interactive flex flex-col bg-white"
                >
                  <div className="flex items-center justify-between">
                    <div className="icon-bubble">
                      <Icon />
                    </div>
                    <span className="text-3xl font-extrabold tracking-tight text-[#dceaf1]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="heading-3 mt-5">{item.title}</h3>

                  <p className="mt-2 text-sm leading-7 text-[#526b8b]">
                    {item.description}
                  </p>

                  <p className="mt-4 font-bold text-[#078b9b]">
                    {item.highlight}
                  </p>

                  <ul className="check-list mt-5 border-t border-[#e5eff4] pt-5 text-sm text-[#526b8b]">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HYBRID DELIVERY MODEL */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow eyebrow--accent">
              A DIFFERENT DELIVERY MODEL
            </p>

            <h2 className="heading-2">
              Local Accountability.
              <span className="text-accent block">Global Expertise.</span>
            </h2>

            <p className="lead mt-5">
              Why choose between the cost of a local team and the uncertainty of
              an unmanaged offshore arrangement?
            </p>

            <p className="mt-4 leading-7 text-[#526b8b]">
              InversEra combines Singapore-based business leadership and
              customer accountability with flexible global delivery
              capabilities. You get a connected technology partner without
              having to manage multiple vendors or disconnected teams.
            </p>

            <ul className="check-list mt-7 text-[#526b8b]">
              <li>Local communication and business alignment.</li>
              <li>Access to specialised global technology talent.</li>
              <li>Flexible onshore and offshore engagement models.</li>
              <li>Coordinated delivery and clear ownership.</li>
            </ul>

            <Link
              href="/services/it-staffing-team-augmentation/"
              className="btn btn-primary mt-8"
            >
              Explore Our Delivery Model <ArrowRight size={17} />
            </Link>
          </div>

          <div className="relative">
            <div className="rounded-[28px] bg-[#f0f8fb] p-6 sm:p-9">
              <div className="rounded-2xl bg-[#06244b] p-7 text-white shadow-xl sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/10 p-3">
                    <Building2 size={26} className="text-[#26c5d0]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#a9eef2]">
                      LOCAL LEADERSHIP
                    </p>
                    <p className="mt-1 text-xl font-bold">Singapore</p>
                  </div>
                </div>

                <div className="my-6 border-l-2 border-dashed border-[#26c5d0]/60 pl-5">
                  <p className="text-sm leading-6 text-white/75">
                    Business alignment, customer communication, governance and
                    accountability.
                  </p>
                </div>

                <div className="flex justify-center py-2">
                  <div className="rounded-full border border-[#26c5d0]/40 bg-[#0aa6b5]/15 px-5 py-2 text-xs font-bold tracking-wider text-[#a9eef2]">
                    ONE CONNECTED TEAM
                  </div>
                </div>

                <div className="my-6 border-l-2 border-dashed border-[#26c5d0]/60 pl-5">
                  <p className="text-sm leading-6 text-white/75">
                    Coordinated expertise, technical execution and flexible
                    delivery.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/10 p-3">
                    <Globe2 size={26} className="text-[#26c5d0]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#a9eef2]">
                      GLOBAL DELIVERY
                    </p>
                    <p className="mt-1 text-xl font-bold">
                      Engineering Capabilities
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-sm font-semibold text-[#526b8b]">
                One accountable partnership. Flexible global expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FLEXIBLE ENGAGEMENT */}
      <section className="section section--tint">
        <div className="container">
          <div className="section-heading text-center mx-auto">
            <p className="eyebrow eyebrow--accent">FLEXIBILITY THAT WORKS</p>
            <h2 className="heading-2">
              One Partner.
              <span className="text-accent"> Multiple Ways to Work.</span>
            </h2>
            <p className="section-intro mx-auto">
              Every business has different requirements. Whether you need an
              individual specialist, an extended engineering team or an
              accountable service partner, we adapt our engagement to your
              needs.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {engagementModels.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="card card--interactive bg-white"
                >
                  <div className="icon-bubble">
                    <Icon />
                  </div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-widest text-[#078b9b]">
                    {item.subtitle}
                  </p>
                  <h3 className="heading-3 mt-2">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#526b8b]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-9 text-center">
            <Link href="/services" className="btn btn-secondary">
              Discover Our Services <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* WORKING PHILOSOPHY */}
      <section className="section">
        <div className="container">
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow eyebrow--accent">OUR WORKING PHILOSOPHY</p>

              <h2 className="heading-2">
                Values Aren't Words on a Wall.
                <span className="text-accent block">They're How We Work.</span>
              </h2>

              <p className="mt-5 leading-7 text-[#526b8b]">
                Our values influence how we respond to a problem, select our
                people, communicate with customers and measure the work we
                deliver.
              </p>

              <div className="mt-8 rounded-2xl bg-[#eff9fb] p-6">
                <Lightbulb size={28} className="text-[#078b9b]" />
                <p className="mt-4 text-lg font-bold leading-7 text-[#0b2e63]">
                  Give us a real business challenge. We'll bring the right
                  expertise and a practical way forward.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {values.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-5 rounded-2xl border border-[#d7e7f0] bg-white p-5 shadow-[0_5px_20px_rgba(11,46,99,0.04)] sm:p-7"
                  >
                    <div className="shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#dff7fa] text-[#078b9b]">
                        <Icon size={24} />
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold tracking-widest text-[#078b9b]">
                        VALUE 0{index + 1}
                      </p>
                      <h3 className="heading-3 mt-2">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#526b8b]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER EXPERIENCE */}
      <section className="section section--navy">
        <div className="container">
          <div className="section-heading mx-auto text-center">
            <p className="eyebrow eyebrow--light">THE EXPERIENCE MATTERS</p>

            <h2 className="heading-2">
              Great Technology.
              <span className="text-accent block">
                A Better Human Experience.
              </span>
            </h2>

            <p className="section-intro mx-auto">
              The difference isn't just what we deliver. It's how quickly the
              right person understands your problem, how clearly we communicate
              and how confidently you can move forward.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition hover:bg-white/[0.10]"
              >
                <p className="text-4xl font-extrabold text-[#26c5d0]">
                  {item.number}
                </p>
                <h3 className="mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE A GOOD FIT FOR */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow eyebrow--accent">
                BUILT AROUND YOUR BUSINESS
              </p>
              <h2 className="heading-2">
                Technology That
                <span className="text-accent"> Grows With You.</span>
              </h2>
              <p className="mt-5 leading-7 text-[#526b8b]">
                Growing organisations need technology that can keep pace with
                changing priorities. Sometimes that means strengthening existing
                IT operations. Sometimes it means bringing in specialised skills
                or modernising critical applications.
              </p>
              <p className="mt-4 leading-7 text-[#526b8b]">
                InversEra offers the flexibility to do both, without forcing you
                into a rigid service model.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="card">
                <Headset className="text-[#078b9b]" size={28} />
                <h3 className="heading-4 mt-4">
                  Businesses Without Large IT Teams
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#526b8b]">
                  Access experienced IT support and expertise without building
                  every capability internally.
                </p>
              </div>

              <div className="card">
                <TrendingUp className="text-[#078b9b]" size={28} />
                <h3 className="heading-4 mt-4">Growing Organisations</h3>
                <p className="mt-2 text-sm leading-6 text-[#526b8b]">
                  Scale technology resources as your business, projects and
                  operational needs evolve.
                </p>
              </div>

              <div className="card">
                <Cloud className="text-[#078b9b]" size={28} />
                <h3 className="heading-4 mt-4">Technology-Led Businesses</h3>
                <p className="mt-2 text-sm leading-6 text-[#526b8b]">
                  Strengthen cloud, application and engineering capabilities
                  with relevant expertise.
                </p>
              </div>

              <div className="card">
                <Clock3 className="text-[#078b9b]" size={28} />
                <h3 className="heading-4 mt-4">
                  Teams Facing Delivery Pressure
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#526b8b]">
                  Get additional bandwidth and specialised talent when project
                  timelines matter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section section--tint">
        <div className="container">
          <div className="relative overflow-hidden rounded-[28px] bg-[#06244b] px-6 py-14 text-center sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#0aa6b5]/20 blur-3xl" />
            <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full bg-[#0aa6b5]/10 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-3xl">
              <p className="eyebrow eyebrow--light">LET'S MOVE FORWARD</p>

              <h2 className="heading-2 text-white">
                Your Business Has Enough to Worry About.
                <span className="block text-[#26c5d0]">
                  Let Us Take Care of IT.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/75">
                Whether you need proactive IT support, specialised technology
                talent or a partner to help transform your technology
                environment, let's start with a conversation.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/contact-us/" className="btn btn-accent btn--large">
                  Let's Build What's Next <ArrowRight size={18} />
                </Link>
                <Link
                  href="/our-story/"
                  className="btn btn-secondary btn--large"
                >
                  Get to Know Us
                </Link>
              </div>

              <p className="mt-6 text-sm text-white/55">
                Think Different. Transform Faster. Engineer the Next Era.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
