import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  Clock3,
  Users,
  Lightbulb,
  Target,
  Globe2,
  MessageCircle,
  TrendingUp,
  Eye,
  Sparkles,
  Quote,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Story | InversEra Technologies",
  description:
    "Discover the people, purpose and philosophy behind InversEra. We are rethinking IT through proactive technology, human expertise and flexible global delivery.",
  alternates: {
    canonical: "/our-story",
  },
  openGraph: {
    title: "Our Story | InversEra Technologies",
    description:
      "We don't just fix broken computers. We prevent the disaster before it happens. Meet the people and purpose behind InversEra.",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - Story Behind Company",
      },
    ],
  },
};

// Update these two filenames if your actual image extensions differ.
const founders = [
  {
    name: "Sheetal Jain",
    role: "Chief Executive Officer",
    image: "/img/sheetal.webp",
    description:
      "Building scalable technology solutions and high-performing teams that drive measurable business growth.",
    story:
      "Sheetal brings over a decade of leadership experience across global digital marketing and creative agencies, including her time as Content Director at Jellyfish. She has led new business acquisition, scaled cross-functional international teams and transformed complex commercial challenges into growth opportunities.",
    focus: [
      "Business Strategy & Growth",
      "IT & AI Transformation",
      "Global Market Expansion",
    ],
    quote:
      "Technology creates its greatest value when it solves real business problems and gives people the freedom to do more.",
  },
  {
    name: "Harshita Baheti",
    role: "Co-Founder & Chief Operating Officer",
    image: "/img/harshita.webp",
    description:
      "Turning business vision into operational excellence through people, processes and meaningful partnerships.",
    story:
      "Harshita leads InversEra's operations and business strategy, with a strong focus on talent acquisition, manpower solutions and delivery excellence. She works to build the right teams, strengthen the company's market presence and develop lasting client relationships that respond to changing business needs.",
    focus: [
      "Global Operations & Delivery",
      "Talent Acquisition & Workforce Solutions",
      "Client Relationships & Business Strategy",
    ],
    quote:
      "The right people, aligned with the right purpose, are what turn business commitments into meaningful results.",
  },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Prevention over firefighting",
    description:
      "We believe good IT is often invisible. Through proactive oversight, monitoring and security practices, we work to identify problems before they disrupt business.",
  },
  {
    icon: MessageCircle,
    title: "Technology without the jargon",
    description:
      "You shouldn't need to be a technology expert to work with one. We explain what is happening, why it matters and what needs to happen next in straightforward language.",
  },
  {
    icon: Clock3,
    title: "Respect for your time",
    description:
      "We recognise that delays cost businesses more than money. We focus on faster decisions, streamlined approvals and bringing the right expertise into the conversation.",
  },
  {
    icon: HeartHandshake,
    title: "Partnership over transactions",
    description:
      "We want to understand your business beyond a support ticket or project brief. Our aim is to become an accountable extension of your team.",
  },
  {
    icon: Users,
    title: "The right people, at the right time",
    description:
      "Technology is only as effective as the people behind it. We connect businesses with relevant expertise through flexible talent and delivery models.",
  },
  {
    icon: Lightbulb,
    title: "Think differently. Transform faster.",
    description:
      "We challenge conventional ways of working and look for practical opportunities to make technology, automation and AI work better for businesses.",
  },
];

const principles = [
  {
    number: "01",
    title: "Listen before we recommend",
    description:
      "Every business has different priorities. We start by understanding your challenges, goals and constraints before proposing technology.",
  },
  {
    number: "02",
    title: "Bring expertise, not unnecessary layers",
    description:
      "We connect the right subject matter experts to the problem, reducing avoidable approval cycles and communication gaps.",
  },
  {
    number: "03",
    title: "Stay accountable",
    description:
      "From onboarding to delivery, we value clear ownership, transparent communication and timely follow-through.",
  },
  {
    number: "04",
    title: "Measure success by your progress",
    description:
      "Our work should make a meaningful difference to operational efficiency, technology reliability and business growth.",
  },
];

export default function OurStoryPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[var(--color-navy-deep)] text-white">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[var(--color-teal)]/15 blur-[110px]" />
          <div className="absolute -bottom-52 -left-40 h-[500px] w-[500px] rounded-full bg-[var(--color-navy)]/60 blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:55px_55px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 sm:px-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-teal-200">
              <Sparkles size={15} />
              More than an IT company. A different way of thinking.
            </div>

            <h1
              style={{ color: "var(--color-white)" }}
              className="max-w-3xl text-4xl font-bold leading-[1.13] tracking-tight sm:text-5xl lg:text-6xl"
            >
              We started with a simple belief.
              <span className="mt-3 block text-[#20C5BE]">
                Technology should make life easier.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              Businesses deserve more than a vendor who shows up when something
              breaks. They deserve a partner who takes ownership, thinks ahead
              and genuinely cares about what happens next.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
              That belief is why we built InversEra. To turn IT from a constant
              source of complexity into something businesses can depend on.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact-us/"
                style={{ color: "var(--color-white)" }}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-teal)] px-6 py-3.5 font-semibold text-white transition hover:bg-[#079491]"
              >
                Let's start a conversation
                <ArrowRight size={18} />
              </Link>

              <a
                href="#our-beginning"
                style={{ color: "var(--color-white)" }}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 font-medium text-white transition hover:bg-white/10"
              >
                Discover our story
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[35px] border border-[var(--color-teal)]/20 rotate-3" />
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-3 shadow-2xl">
              <div className="flex aspect-[5/4] flex-col justify-between rounded-2xl bg-gradient-to-br from-[#123B73] via-[#0C3155] to-[#071B36] p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-teal)]/20 text-[#35D4CB]">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="text-sm font-medium tracking-wide text-slate-300">
                    OUR FOUNDING BELIEF
                  </span>
                </div>

                <div>
                  <p className="text-3xl font-bold leading-tight sm:text-4xl">
                    Don't wait for IT to break.
                    <span className="mt-2 block text-[#35D4CB]">
                      Make it better before it does.
                    </span>
                  </p>
                  <div className="mt-7 h-1 w-20 rounded-full bg-[var(--color-teal)]" />
                  <p className="mt-5 text-sm leading-6 text-slate-300">
                    Proactive technology. Human expertise. Business-first
                    thinking.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/15 pt-5 text-xs tracking-wider text-slate-300">
                  <span>INVERSERA TECHNOLOGIES</span>
                  <span>THINK DIFFERENT. TRANSFORM FASTER.</span>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -left-6 hidden rounded-2xl border border-white/10 bg-[#102C4C] p-5 shadow-xl sm:block">
              <p className="text-xs font-medium uppercase tracking-widest text-slate-300">
                Our approach
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                Prevention. Not reaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE ORIGIN STORY */}
      <section id="our-beginning" className="bg-white py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-teal-dark)]">
              <span className="h-px w-8 bg-[var(--color-teal)]" />
              Where it all began
            </span>

            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-[var(--color-navy)] sm:text-4xl lg:text-5xl">
              We saw a problem that businesses had simply learned to live with.
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              <p>
                For many businesses, working with IT service providers had
                become an unnecessarily complicated experience. Costs kept
                increasing, but the value wasn't always clear. A simple issue
                could pass through multiple approval levels before reaching
                someone who could actually solve it.
              </p>

              <p>
                When businesses needed specialised expertise, they faced lengthy
                hiring cycles, expensive full-time resources or
                difficult-to-manage offshore arrangements. And when technology
                failed, support often began only after the damage was done.
              </p>

              <p className="font-medium text-slate-800">
                We kept coming back to one question: Why should businesses have
                to spend so much time managing their technology partners instead
                of focusing on their own business?
              </p>

              <p>
                We believed there was a better way. A model where the right
                people could be brought in faster, where costs were transparent,
                where communication was simple, and where preventing problems
                mattered more than fixing them.
              </p>

              <p>InversEra was created to make that alternative real.</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-[var(--color-teal)]/10 blur-2xl" />
            <div className="relative rounded-[28px] bg-[#F2F7FA] p-7 sm:p-10">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-navy)] text-white">
                <Eye size={27} />
              </div>

              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--color-teal-dark)]">
                The realisation
              </p>

              <blockquote className="mt-5 text-2xl font-semibold leading-snug text-[var(--color-navy)] sm:text-3xl">
                "Businesses don't need more IT complexity. They need someone who
                takes responsibility for making it simpler."
              </blockquote>

              <div className="mt-8 h-1 w-16 rounded-full bg-[var(--color-teal)]" />

              <p className="mt-5 text-sm leading-7 text-slate-500">
                This became the thinking behind our services, our delivery model
                and the way we build relationships with every customer.
              </p>
            </div>

            <div className="relative mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[var(--color-navy)] p-6 text-white">
                <p className="text-sm text-blue-200">The old approach</p>
                <p className="mt-3 text-xl font-bold">React & Repair</p>
                <p className="mt-2 text-sm leading-6 text-blue-100/75">
                  Wait for things to go wrong.
                </p>
              </div>
              <div className="rounded-2xl bg-[#E8F8F6] p-6 text-[var(--color-navy)]">
                <p className="text-sm text-[#078D89]">The InversEra way</p>
                <p className="mt-3 text-xl font-bold">Predict & Prevent</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Stay ahead of the problem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NAME AND PHILOSOPHY */}
      <section className="relative overflow-hidden bg-[var(--color-navy-deep)] py-24 text-white sm:py-28">
        <div className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-[var(--color-teal)]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#35C9C1]">
              What our name stands for
            </span>

            <h2
              style={{ color: "var(--color-white)" }}
              className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl"
            >
              Invers<span className="text-[#35C9C1]">Era</span>
            </h2>

            <p className="mt-4 text-xl font-medium text-slate-300">
              Inverting a New Era of IT.
            </p>

            <p className="mt-8 text-lg leading-8 text-slate-300">
              The name represents our willingness to question the traditional
              way of doing things. To invert an outdated model and create a new
              era where technology works for businesses, not the other way
              around.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-8">
              <Target className="mb-6 text-[#35C9C1]" size={30} />
              <h3
                style={{ color: "var(--color-white)" }}
                className="text-xl font-bold text-white"
              >
                Invert the old model
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                From reactive IT support to proactive technology management.
                From unpredictable bills to transparent, flexible engagement
                models.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-8">
              <HeartHandshake className="mb-6 text-[#35C9C1]" size={30} />
              <h3
                style={{ color: "var(--color-white)" }}
                className="text-xl font-bold text-white"
              >
                Put people first
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                From distant vendor relationships to genuine partnerships. From
                technical jargon to clear conversations and accountable support.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-8">
              <TrendingUp className="mb-6 text-[#35C9C1]" size={30} />
              <h3
                style={{ color: "var(--color-white)" }}
                className="text-xl font-bold text-white"
              >
                Build the next era
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Bringing together human expertise, cloud, automation and AI to
                help businesses move forward with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="bg-[#F4F8FB] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-teal-dark)]">
              Our purpose
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[var(--color-navy)] sm:text-5xl">
              Give businesses the freedom to focus on what they do best.
            </h2>

            <p className="mt-7 text-lg leading-8 text-slate-600">
              We exist to make enterprise-grade technology expertise more
              accessible, flexible and human. Whether a business needs
              dependable IT operations, specialised cloud expertise or the right
              people to accelerate a project, we want to remove the friction
              that stands in its way.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Peace of mind",
                text: "Technology systems that are monitored, managed and looked after.",
              },
              {
                icon: Users,
                title: "Access to expertise",
                text: "The right specialists without the burden of building every capability in-house.",
              },
              {
                icon: Globe2,
                title: "Flexible delivery",
                text: "Local accountability combined with scalable global engineering resources.",
              },
              {
                icon: TrendingUp,
                title: "Business progress",
                text: "Practical technology that supports efficiency, resilience and growth.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F6] text-[#078F8B]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-[var(--color-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW WE THINK */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-teal-dark)]">
              What guides us
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[var(--color-navy)] sm:text-5xl">
              Our values aren't words on a wall. They're how we work.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              They influence how we respond to a problem, how we select our
              people, how we communicate with customers and how we measure the
              work we deliver.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:border-[var(--color-teal)]/50 hover:shadow-xl"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F8F6] text-[#078F8B] transition group-hover:bg-[var(--color-teal)] group-hover:text-white">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[var(--color-navy)]">
                    {value.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CUSTOMER EXPERIENCE */}
      <section className="bg-[#F4F8FB] py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-teal-dark)]">
              A better experience
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-[var(--color-navy)] sm:text-5xl">
              Because the experience matters just as much as the technology.
            </h2>
            <p className="mt-7 text-base leading-8 text-slate-600">
              Great technology services are not just about technical
              capabilities. They are about how quickly the right person
              understands a problem, how clearly a solution is communicated and
              how confidently a customer can move forward.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-600">
              We work to make every interaction straightforward, from the first
              conversation to onboarding, delivery and ongoing support.
            </p>
          </div>

          <div className="space-y-4">
            {principles.map((item) => (
              <div
                key={item.number}
                className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <span className="shrink-0 text-2xl font-bold text-[var(--color-teal-dark)]">
                  {item.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-[var(--color-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-teal-dark)]">
              The people behind the purpose
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-[var(--color-navy)] sm:text-5xl">
              Different strengths. One shared belief.
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              InversEra is shaped by people who understand that business growth
              requires more than technology. It requires vision, commercial
              understanding, the right talent and disciplined execution.
            </p>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {founders.map((person, index) => (
              <article
                key={person.name}
                className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm"
              >
                <div className="grid sm:grid-cols-[.8fr_1.2fr]">
                  <div className="relative min-h-[350px] bg-[#E9F0F6] sm:min-h-[470px]">
                    <Image
                      src={person.image}
                      alt={`${person.name}, ${person.role} at InversEra`}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-col p-7 sm:p-8">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-teal-dark)]">
                      {person.role}
                    </span>
                    <h3 className="mt-3 text-2xl font-bold text-[var(--color-navy)]">
                      {person.name}
                    </h3>

                    <p className="mt-4 text-sm font-medium leading-6 text-slate-700">
                      {person.description}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-slate-600">
                      {person.story}
                    </p>

                    <div className="mt-6">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Leadership focus
                      </p>
                      <ul className="space-y-3">
                        {person.focus.map((focus) => (
                          <li
                            key={focus}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-[var(--color-teal-dark)]"
                            />
                            {focus}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto border-t border-slate-100 pt-6">
                      <Quote
                        size={20}
                        className="text-[var(--color-teal-dark)]"
                      />
                      <p className="mt-3 text-sm italic leading-7 text-[var(--color-navy)]">
                        "{person.quote}"
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-7 text-slate-500">
            Together, our leadership brings commercial thinking, operational
            discipline and a people-first approach to building a technology
            partner businesses can rely on.
          </p>
        </div>
      </section>

      {/* OUR DELIVERY PHILOSOPHY */}
      <section className="relative overflow-hidden bg-[var(--color-navy-deep)] py-24 text-white sm:py-28">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[var(--color-navy)]/60 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[#35C9C1]">
                Our way forward
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-white! sm:text-5xl">
                Local accountability. Global expertise. One team.
              </h2>

              <p className="mt-7 text-base leading-8 text-slate-300">
                We believe businesses shouldn't have to choose between expensive
                local resources and distant offshore delivery. InversEra brings
                together local leadership and scalable global engineering to
                create a flexible, accountable partnership.
              </p>

              <p className="mt-5 text-base leading-8 text-slate-300">
                With Singapore as our business base and global delivery
                capabilities supporting our operations, we aim to give customers
                the right expertise, communication and flexibility their
                business needs.
              </p>

              <Link
                href="/contact-us/"
                style={{ color: "var(--color-white)" }}
                className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[var(--color-teal)] px-6 py-3.5 font-semibold text-white transition hover:bg-[#079491]"
              >
                Explore a partnership
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-7">
                <Globe2 size={29} className="text-[#35C9C1]" />
                <h3
                  style={{ color: "var(--color-white)" }}
                  className="mt-5 text-xl font-bold text-white"
                >
                  Local presence
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Singapore-based leadership, communication and accountability.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-7">
                <Users size={29} className="text-[#35C9C1]" />
                <h3
                  style={{ color: "var(--color-white)" }}
                  className="mt-5 text-xl font-bold text-white"
                >
                  Global talent
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Access to specialised technical expertise and flexible
                  delivery teams.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-7">
                <ShieldCheck size={29} className="text-[#35C9C1]" />
                <h3
                  style={{ color: "var(--color-white)" }}
                  className="mt-5 text-xl font-bold text-white"
                >
                  Proactive IT
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  A prevention-led approach to managing technology and
                  operational risks.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-7">
                <Sparkles size={29} className="text-[#35C9C1]" />
                <h3
                  style={{ color: "var(--color-white)" }}
                  className="mt-5 text-xl font-bold text-white"
                >
                  Future ready
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Practical adoption of cloud, automation and emerging
                  technologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center sm:px-10">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-teal-dark)]">
            Looking ahead
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[var(--color-navy)] sm:text-5xl">
            We aren't just building an IT services company.
            <span className="block text-[var(--color-teal-dark)]">
              We're building a better way to work with technology.
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-600">
            Our ambition is to become a trusted technology partner for growing
            businesses across markets. A partner known not just for technical
            capability, but for dependable people, meaningful relationships and
            the confidence that comes from knowing someone is looking ahead.
          </p>

          <p className="mt-7 text-base font-semibold text-[var(--color-navy)]">
            Think Different. Transform Faster. Engineer the Next Era.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#EAF7F6] px-6 py-20 sm:px-10 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-9 rounded-[28px] bg-[var(--color-navy)] px-8 py-12 text-center text-white shadow-xl sm:px-14 lg:flex-row lg:text-left">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#55D4CC]">
              Your next chapter starts here
            </span>
            <h2
              style={{ color: "var(--color-white)" }}
              className="mt-4 text-3xl font-bold sm:text-4xl"
            >
              Let's make technology work better for your business.
            </h2>
            <p className="mt-4 text-base leading-7 text-blue-100/80">
              Whether you're looking to strengthen your IT operations, access
              specialised talent or transform your technology environment, we'd
              love to understand your goals.
            </p>
          </div>

          <Link
            href="/contact-us/"
            style={{ color: "var(--color-white)" }}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--color-teal)] px-7 py-4 font-semibold text-white transition hover:bg-[#079491]"
          >
            Talk to our team
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
