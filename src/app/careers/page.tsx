import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers at InversEra | Build Technology That Matters",
  description:
    "Explore career opportunities at InversEra. Join our team and help businesses build secure, reliable, and scalable technology solutions. Apply for our open Salesforce Full Stack Engineer position.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers at InversEra | Grow With Us",
    description:
      "Build meaningful technology solutions, grow your career, and make a difference with InversEra.",
    url: "/careers",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - Careers",
      },
    ],
  },
};

const jobs = [
  {
    id: "full-stack-salesforce",
    title: "Full Stack Software Engineer (Salesforce)",
    location: "Singapore",
    workMode: "On-site",
    employment: "Full-time",
    experience: "Experienced professional",
    category: "Engineering & Development",
    linkedin:
      "https://www.linkedin.com/jobs/view/4494807808/?trackingId=oUm09SCESzWAeCokMd9y9Q%3D%3D",
    intro:
      "We're looking for a talented Full Stack Software Engineer with Salesforce expertise to build, integrate, and maintain modern business applications. You'll work across the technology stack, connecting Salesforce with web applications and internal systems.",
    responsibilities: [
      "Develop responsive front-end interfaces and intuitive user experiences.",
      "Build scalable back-end services, APIs, and application integrations.",
      "Customize Salesforce objects, workflows, Apex, and Lightning Web Components.",
      "Integrate Salesforce with external platforms using REST APIs and modern integration patterns.",
      "Collaborate with cross-functional teams to understand requirements and deliver practical solutions.",
      "Optimize application performance, troubleshoot issues, and maintain code quality.",
      "Contribute to testing, version control, and CI/CD deployment processes.",
    ],
    qualifications: [
      "Strong front-end development skills, including HTML, CSS, and modern JavaScript.",
      "Experience in back-end web development and software engineering.",
      "Full-stack development experience across the application stack.",
      "Knowledge of Salesforce development, including Apex, Lightning Web Components, configuration, and integrations.",
      "Experience with RESTful APIs, JSON, and third-party integrations.",
      "Familiarity with React, Vue, Angular, or similar frameworks.",
      "Working knowledge of Git, CI/CD pipelines, and automated testing.",
      "Strong problem-solving skills and the ability to collaborate with technical and non-technical stakeholders.",
      "Bachelor's degree in Computer Science, IT, Engineering, or equivalent practical experience.",
    ],
  },
];

const values = [
  {
    number: "01",
    title: "Meaningful work",
    description:
      "Solve real technology challenges and help businesses operate with greater confidence, security, and efficiency.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Continuous growth",
    description:
      "Keep learning, explore emerging technologies, and build skills that move your career forward.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Ownership & trust",
    description:
      "Take initiative, share ideas, and make a genuine contribution to the work you deliver.",
    icon: "◇",
  },
  {
    number: "04",
    title: "People first",
    description:
      "Work with people who value collaboration, open communication, and respect for different perspectives.",
    icon: "♡",
  },
];

const mailto =
  "mailto:sheetal@inversera.com?subject=Application%20-%20Full%20Stack%20Software%20Engineer%20(Salesforce)";

export default function CareersPage() {
  return (
    <main className="bg-white text-[var(--color-text)]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[var(--color-surface)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-36 h-[420px] w-[420px] rounded-full bg-[var(--color-cyan)] opacity-70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-24 h-[360px] w-[360px] rounded-full bg-[#e5f3ff] opacity-80 blur-3xl"
        />

        <div className="container relative grid items-center gap-12 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div>
            <p className="eyebrow eyebrow--accent">CAREERS AT INVERSERA</p>

            <h1 className="heading-1 heading--wide">
              Build your future.
              <span className="text-accent"> Make an impact.</span>
            </h1>

            <p className="lead mt-6">
              Great technology starts with great people. At InversEra, we bring
              together curious minds, problem-solvers, and technology
              enthusiasts to make businesses stronger, smarter, and more secure.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#open-positions" className="btn btn-primary btn--large">
                Explore opportunities <span aria-hidden="true">→</span>
              </a>
              <a href="#our-culture" className="btn btn-secondary btn--large">
                Life at InversEra
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-[var(--color-text-muted)]">
              <span className="flex items-center gap-2">
                <span className="text-[var(--color-teal-dark)]">✦</span>
                Learn and grow
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[var(--color-teal-dark)]">✦</span>
                Make a difference
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[var(--color-teal-dark)]">✦</span>
                Build what's next
              </span>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-white p-5 shadow-[0_24px_70px_rgba(11,46,99,0.12)]">
              <div className="rounded-[1.5rem] bg-[var(--color-navy-deep)] p-7 text-white sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#a9eef2]">
                    THE INVERSERA WAY
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                    Together
                  </span>
                </div>

                <div className="my-12">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-1 w-12 rounded-full bg-[#26c5d0]" />
                    <span className="text-sm text-blue-100">
                      People. Purpose. Possibilities.
                    </span>
                  </div>
                  <p className="max-w-sm text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                    Technology is our work.
                    <span className="text-[#26c5d0]">
                      {" "}
                      People are our strength.
                    </span>
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-white/15 pt-6">
                  <div>
                    <div className="text-2xl font-extrabold text-[#26c5d0]">
                      01
                    </div>
                    <div className="mt-1 text-xs text-blue-100">
                      Think boldly
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-[#26c5d0]">
                      02
                    </div>
                    <div className="mt-1 text-xs text-blue-100">
                      Work together
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-[#26c5d0]">
                      03
                    </div>
                    <div className="mt-1 text-xs text-blue-100">
                      Grow together
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <span className="icon-bubble !h-11 !w-11 text-xl">✦</span>
                <div>
                  <p className="mb-0 text-sm font-extrabold text-[var(--color-navy)]">
                    Your ideas matter
                  </p>
                  <p className="mb-0 text-xs text-[var(--color-text-muted)]">
                    Bring your perspective
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section">
        <div className="container grid items-start gap-10 md:grid-cols-2 md:gap-20">
          <div>
            <p className="eyebrow">MORE THAN A WORKPLACE</p>
            <h2 className="heading-2">
              Be part of something
              <span className="text-accent"> meaningful.</span>
            </h2>
          </div>

          <div className="space-y-4 text-[var(--color-text-muted)]">
            <p>
              InversEra was built around a simple belief: every business
              deserves access to dependable, secure, and modern technology. We
              help make that possible.
            </p>
            <p>
              Behind every reliable system, successful transformation, and happy
              customer is a team of people who care about doing things right.
            </p>
            <p>
              We are building a team that values practical thinking, technical
              excellence, accountability, and a willingness to learn. If you
              enjoy solving problems and creating real value, we would love to
              hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section id="our-culture" className="section section--tint scroll-mt-24">
        <div className="container">
          <div className="section-heading text-center mx-auto">
            <p className="eyebrow eyebrow--accent">WHAT MAKES US DIFFERENT</p>
            <h2 className="heading-2">
              A place where you can
              <span className="text-accent"> grow and contribute.</span>
            </h2>
            <p className="section-intro mx-auto">
              We believe the best work happens when people have the opportunity
              to learn, contribute, and take ownership.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.number}
                className="card card--interactive flex flex-col"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="icon-bubble text-2xl">{value.icon}</span>
                  <span className="text-sm font-extrabold tracking-widest text-[var(--color-teal-dark)]">
                    {value.number}
                  </span>
                </div>
                <h3>{value.title}</h3>
                <p className="text-sm leading-7 text-[var(--color-text-muted)]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WORKING WITH US */}
      <section className="section">
        <div className="container">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <p className="eyebrow">YOUR NEXT CHAPTER</p>
              <h2 className="heading-2 heading--compact">
                Bring your talent.
                <span className="text-accent"> Find your purpose.</span>
              </h2>
              <p className="mt-5 leading-8 text-[var(--color-text-muted)]">
                Whether you are developing applications, strengthening
                infrastructure, or helping businesses navigate technology, your
                contribution can have a lasting impact.
              </p>
              <p className="leading-8 text-[var(--color-text-muted)]">
                We value people who ask questions, challenge assumptions, share
                knowledge, and take pride in the solutions they create.
              </p>
            </div>

            <div className="rounded-3xl bg-[var(--color-navy-deep)] p-8 text-white sm:p-10">
              <p className="eyebrow eyebrow--light">OUR BELIEF</p>
              <h3 className="!text-2xl !leading-snug !text-white sm:!text-3xl">
                Technology should empower people, not complicate their lives.
              </h3>
              <div className="my-7 h-px bg-white/20" />
              <p className="mb-0 leading-8 text-blue-100">
                That is the thinking behind everything we do at InversEra. We
                are looking for people who share this belief and want to turn it
                into meaningful work.
              </p>
              <div className="mt-7 text-sm font-bold text-[#26c5d0]">
                Think differently. Build responsibly. Grow together.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section
        id="open-positions"
        className="section section--tint scroll-mt-24"
      >
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow eyebrow--accent">JOIN OUR TEAM</p>
            <h2 className="heading-2">
              Explore our <span className="text-accent">open positions.</span>
            </h2>
            <p className="section-intro">
              Find a role that matches your skills and ambitions. Take the next
              step in your professional journey with InversEra.
            </p>
          </div>

          <div className="space-y-6">
            {jobs.map((job) => (
              <article
                key={job.id}
                id={job.id}
                className="overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]"
              >
                {/* Job header */}
                <div className="border-b border-[var(--color-border)] p-6 sm:p-9">
                  <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                    <div>
                      <span className="pill mb-4">
                        <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" />
                        Currently hiring
                      </span>

                      <h3 className="!text-2xl sm:!text-3xl">{job.title}</h3>

                      <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                        {job.category}
                      </p>
                    </div>

                    <a
                      href={mailto}
                      className="btn btn-primary btn--large shrink-0"
                    >
                      Apply for this role
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <span className="pill">
                      <span aria-hidden="true">⌖</span>
                      {job.location}
                    </span>
                    <span className="pill">
                      <span aria-hidden="true">◷</span>
                      {job.workMode}
                    </span>
                    <span className="pill">
                      <span aria-hidden="true">▣</span>
                      {job.employment}
                    </span>
                  </div>
                </div>

                {/* Job content */}
                <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[1fr_0.9fr]">
                  <div>
                    <h4 className="mb-4">About the role</h4>
                    <p className="leading-8 text-[var(--color-text-muted)]">
                      {job.intro}
                    </p>

                    <h4 className="mb-4 mt-8">What you'll do</h4>
                    <ul className="check-list text-sm leading-7 text-[var(--color-text-muted)]">
                      {job.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-4">What we're looking for</h4>
                    <ul className="check-list text-sm leading-7 text-[var(--color-text-muted)]">
                      {job.qualifications.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div className="mt-8 rounded-2xl bg-[var(--color-surface)] p-5">
                      <p className="mb-2 text-sm font-extrabold text-[var(--color-navy)]">
                        Ready to apply?
                      </p>
                      <p className="mb-4 text-sm leading-6 text-[var(--color-text-muted)]">
                        Share your resume and a brief introduction. Mention the
                        position title in your email subject.
                      </p>
                      <a href={mailto} className="btn btn-accent btn--full">
                        <span aria-hidden="true">✉</span>
                        Send your resume
                      </a>
                      <p className="mb-0 mt-3 break-all text-center text-xs text-[var(--color-text-muted)]">
                        sheetal@inversera.com
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] bg-white px-6 py-5 sm:px-9">
                  <span className="text-xs text-[var(--color-text-soft)]">
                    Interested? We would love to hear from you.
                  </span>
                  <a
                    href={job.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-[var(--color-teal-dark)] hover:text-[var(--color-navy)]"
                  >
                    View original job listing ↗
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-[var(--color-text-muted)]">
            Do not see the right opportunity? We still welcome introductions
            from talented people.
          </p>
          <div className="mt-4 text-center">
            <a
              href="mailto:sheetal@inversera.com?subject=General%20Career%20Enquiry"
              className="font-bold text-[var(--color-teal-dark)] underline underline-offset-4"
            >
              Introduce yourself to our team →
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section section--navy">
        <div className="container text-center">
          <p className="eyebrow eyebrow--light">YOUR JOURNEY STARTS HERE</p>
          <h2 className="heading-2 mx-auto max-w-3xl !text-white">
            Great things happen when
            <span className="text-accent"> people grow together.</span>
          </h2>
          <p className="section-intro mx-auto mt-5">
            Your next opportunity could be the beginning of something
            meaningful. Let's build it together.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#open-positions" className="btn btn-accent btn--large">
              Explore open positions →
            </a>
            <a
              href="mailto:sheetal@inversera.com?subject=Career%20Enquiry%20-%20InversEra"
              className="btn btn-secondary btn--large"
            >
              Contact our hiring team
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
