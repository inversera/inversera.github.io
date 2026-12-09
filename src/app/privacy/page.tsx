import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | InversEra",
  description:
    "Learn how InversEra collects, uses, protects, and manages personal information when you visit our website or use our IT services.",
  alternates: {
    canonical: "https://inversera.com/privacy/",
  },
};

const sections = [
  { id: "introduction", title: "1. Introduction" },
  { id: "information-we-collect", title: "2. Information We Collect" },
  { id: "how-we-use-information", title: "3. How We Use Your Information" },
  { id: "cookies-tracking", title: "4. Cookies and Tracking Technologies" },
  { id: "analytics-tools", title: "5. Analytics and Third-Party Tools" },
  { id: "sharing-information", title: "6. Sharing of Information" },
  { id: "international-transfers", title: "7. International Data Transfers" },
  { id: "data-retention", title: "8. Data Retention and Security" },
  { id: "your-rights", title: "9. Your Privacy Rights" },
  { id: "external-links", title: "10. Third-Party Websites" },
  { id: "children", title: "11. Children's Privacy" },
  { id: "changes", title: "12. Changes to This Policy" },
  { id: "contact", title: "13. Contact Us" },
];

const headingClass =
  "text-xl md:text-2xl font-semibold text-slate-900 tracking-tight mb-4";

const paragraphClass = "text-slate-600 leading-7 mb-4";

const listClass = "list-disc pl-6 space-y-2 text-slate-600 leading-7 mb-4";

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-slate-950 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400 mb-4">
              Legal & Compliance
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg text-slate-300 leading-8">
              Your privacy matters to us. This policy explains how InversEra
              collects, uses, stores, and protects your personal information
              when you visit our website or interact with our services.
            </p>
            <p className="text-sm text-slate-400 mt-6">
              Last updated: December 9, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 lg:gap-20">
            {/* Table of Contents */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <h2 className="font-semibold text-slate-900 mb-5">
                On this page
              </h2>
              <nav>
                <ul className="space-y-3">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-sm text-slate-500 hover:text-teal-600 transition-colors"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <article className="max-w-4xl">
              <section id="introduction" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>1. Introduction</h2>
                <p className={paragraphClass}>
                  InversEra ("we", "our", or "us") respects your privacy and is
                  committed to protecting the personal information of
                  individuals who visit our website, communicate with us, or
                  engage with our services.
                </p>
                <p className={paragraphClass}>
                  This Privacy Policy describes our practices regarding personal
                  information collected through our website,
                  https://inversera.com, and other interactions with our
                  business.
                </p>
                <p className={paragraphClass}>
                  Our privacy practices are intended to comply with applicable
                  data protection laws, including Singapore's Personal Data
                  Protection Act 2012 (PDPA), where applicable.
                </p>
              </section>

              <section
                id="information-we-collect"
                className="mb-12 scroll-mt-24"
              >
                <h2 className={headingClass}>2. Information We Collect</h2>
                <p className={paragraphClass}>
                  Depending on how you interact with us, we may collect the
                  following categories of information:
                </p>

                <h3 className="font-semibold text-slate-800 mb-2">
                  Personal and Contact Information
                </h3>
                <ul className={listClass}>
                  <li>Name and professional designation.</li>
                  <li>Email address and telephone number.</li>
                  <li>Company name and business details.</li>
                  <li>
                    Information submitted through contact forms, enquiries, or
                    consultation requests.
                  </li>
                </ul>

                <h3 className="font-semibold text-slate-800 mb-2">
                  Technical and Usage Information
                </h3>
                <ul className={listClass}>
                  <li>IP address and approximate geographical location.</li>
                  <li>
                    Browser type, operating system, and device information.
                  </li>
                  <li>Pages visited, referring URLs, and browsing activity.</li>
                  <li>
                    Time spent on pages, clicks, scrolling, and navigation
                    patterns.
                  </li>
                  <li>
                    Website performance, error, and diagnostic information.
                  </li>
                </ul>

                <h3 className="font-semibold text-slate-800 mb-2">
                  Business and Recruitment Information
                </h3>
                <p className={paragraphClass}>
                  If you contact us regarding business opportunities,
                  partnerships, employment, or recruitment, we may collect
                  information such as your professional experience, CV,
                  qualifications, and other details you voluntarily provide.
                </p>
              </section>

              <section
                id="how-we-use-information"
                className="mb-12 scroll-mt-24"
              >
                <h2 className={headingClass}>3. How We Use Your Information</h2>
                <p className={paragraphClass}>
                  We use collected information for legitimate business purposes,
                  including:
                </p>
                <ul className={listClass}>
                  <li>Responding to enquiries and communication requests.</li>
                  <li>
                    Providing information about our IT services, software
                    engineering, and technology solutions.
                  </li>
                  <li>
                    Evaluating business opportunities and potential
                    partnerships.
                  </li>
                  <li>
                    Improving website usability, content, and performance.
                  </li>
                  <li>
                    Understanding visitor interests and website usage patterns.
                  </li>
                  <li>
                    Monitoring website security, preventing fraud, and
                    troubleshooting technical issues.
                  </li>
                  <li>
                    Managing recruitment and employment-related enquiries.
                  </li>
                  <li>
                    Complying with applicable legal and regulatory requirements.
                  </li>
                </ul>
              </section>

              <section id="cookies-tracking" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>
                  4. Cookies and Tracking Technologies
                </h2>
                <p className={paragraphClass}>
                  Our website may use cookies, web beacons, pixels, local
                  storage, and similar technologies to improve your browsing
                  experience and understand how visitors interact with our
                  website.
                </p>
                <p className={paragraphClass}>
                  These technologies may help us:
                </p>
                <ul className={listClass}>
                  <li>Remember preferences and website settings.</li>
                  <li>Measure website traffic and visitor engagement.</li>
                  <li>Understand navigation patterns and user behaviour.</li>
                  <li>
                    Identify technical issues and improve website performance.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  You can manage or disable cookies through your browser
                  settings. Please note that disabling certain cookies may
                  affect some website functionality.
                </p>
              </section>

              <section id="analytics-tools" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>
                  5. Analytics and Third-Party Tools
                </h2>
                <p className={paragraphClass}>
                  We use third-party analytics and website monitoring services
                  to understand how visitors interact with our website and to
                  improve our digital experience.
                </p>

                <h3 className="font-semibold text-slate-800 mb-2">
                  Google Analytics
                </h3>
                <p className={paragraphClass}>
                  We may use Google Analytics to collect information about
                  website traffic, visitor behaviour, page views, referral
                  sources, device categories, and general engagement metrics.
                  Google may process this information in accordance with its own
                  privacy policies.
                </p>
                <p className={paragraphClass}>
                  More information:{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline"
                  >
                    Google Privacy Policy
                  </a>
                  .
                </p>

                <h3 className="font-semibold text-slate-800 mb-2">
                  Microsoft Clarity
                </h3>
                <p className={paragraphClass}>
                  We may use Microsoft Clarity to understand how visitors
                  interact with our website through behavioural analytics,
                  heatmaps, and session recordings. These insights help us
                  identify usability issues, understand navigation patterns, and
                  improve the overall website experience.
                </p>
                <p className={paragraphClass}>
                  Microsoft Clarity may collect information about clicks,
                  scrolling, mouse movements, and other website interactions.
                  Certain information may be masked or excluded from recordings
                  to help protect user privacy.
                </p>
                <p className={paragraphClass}>
                  More information:{" "}
                  <a
                    href="https://privacy.microsoft.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:underline"
                  >
                    Microsoft Privacy Statement
                  </a>
                  .
                </p>

                <h3 className="font-semibold text-slate-800 mb-2">
                  Other Analytics and Technology Providers
                </h3>
                <p className={paragraphClass}>
                  We may use other similar analytics, monitoring, advertising,
                  security, and performance tools from time to time. These
                  providers may collect technical and usage information through
                  cookies or similar technologies to provide their services.
                </p>
              </section>

              <section id="sharing-information" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>6. Sharing of Information</h2>
                <p className={paragraphClass}>
                  We do not sell your personal information. However, we may
                  share relevant information with trusted third parties when
                  necessary for legitimate business operations, including:
                </p>
                <ul className={listClass}>
                  <li>Website hosting and cloud infrastructure providers.</li>
                  <li>
                    Analytics and website performance monitoring providers.
                  </li>
                  <li>
                    Communication and customer relationship management
                    platforms.
                  </li>
                  <li>
                    Professional advisors, auditors, and legal consultants.
                  </li>
                  <li>
                    Government authorities or regulatory bodies when required by
                    law.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  We expect service providers processing personal information on
                  our behalf to implement appropriate safeguards and use such
                  information only for authorized purposes.
                </p>
              </section>

              <section
                id="international-transfers"
                className="mb-12 scroll-mt-24"
              >
                <h2 className={headingClass}>
                  7. International Data Transfers
                </h2>
                <p className={paragraphClass}>
                  InversEra is based in Singapore and may work with clients,
                  partners, and technology providers located in different
                  countries.
                </p>
                <p className={paragraphClass}>
                  Consequently, personal information may be transferred to or
                  processed in countries outside Singapore, depending on the
                  services and technology platforms we use.
                </p>
                <p className={paragraphClass}>
                  Where personal information is transferred outside Singapore,
                  we take reasonable steps to ensure that the information
                  receives a standard of protection comparable to that required
                  under applicable Singapore data protection laws.
                </p>
              </section>

              <section id="data-retention" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>8. Data Retention and Security</h2>
                <p className={paragraphClass}>
                  We retain personal information only for as long as reasonably
                  necessary to fulfil the purposes for which it was collected,
                  meet business requirements, resolve disputes, and comply with
                  applicable legal obligations.
                </p>
                <p className={paragraphClass}>
                  We implement reasonable administrative, technical, and
                  organizational safeguards to protect personal information
                  against unauthorized access, disclosure, alteration, loss, or
                  misuse.
                </p>
                <p className={paragraphClass}>
                  However, no method of electronic transmission or storage can
                  be guaranteed to be completely secure.
                </p>
              </section>

              <section id="your-rights" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>9. Your Privacy Rights</h2>
                <p className={paragraphClass}>
                  Subject to applicable laws, including Singapore's PDPA, you
                  may have the right to:
                </p>
                <ul className={listClass}>
                  <li>
                    Request access to personal information we hold about you.
                  </li>
                  <li>
                    Request correction of inaccurate or incomplete personal
                    information.
                  </li>
                  <li>
                    Withdraw consent for the collection, use, or disclosure of
                    personal information, subject to legal and contractual
                    restrictions.
                  </li>
                  <li>
                    Request information about how your personal information has
                    been used or disclosed, where applicable.
                  </li>
                  <li>
                    Request deletion or cessation of retention where permitted
                    by applicable law.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  You can also manage cookies through your browser settings and
                  use the privacy controls offered by third-party analytics
                  providers.
                </p>
                <p className={paragraphClass}>
                  We may need to verify your identity before processing certain
                  requests.
                </p>
              </section>

              <section id="external-links" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>10. Third-Party Websites</h2>
                <p className={paragraphClass}>
                  Our website may contain links to external websites, platforms,
                  or services operated by third parties. These websites have
                  their own privacy policies and data handling practices.
                </p>
                <p className={paragraphClass}>
                  We are not responsible for the privacy practices, content, or
                  security of third-party websites. We encourage you to review
                  their privacy policies before sharing personal information.
                </p>
              </section>

              <section id="children" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>11. Children's Privacy</h2>
                <p className={paragraphClass}>
                  Our website and services are intended primarily for businesses
                  and individuals acting in a professional capacity. We do not
                  knowingly collect personal information from children without
                  appropriate consent where required by law.
                </p>
                <p className={paragraphClass}>
                  If you believe a child has provided personal information to
                  us, please contact us so that we can review the matter and
                  take appropriate action.
                </p>
              </section>

              <section id="changes" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>12. Changes to This Policy</h2>
                <p className={paragraphClass}>
                  We may update this Privacy Policy periodically to reflect
                  changes in our business practices, technology, applicable
                  laws, or regulatory requirements.
                </p>
                <p className={paragraphClass}>
                  Any updates will be published on this page along with the
                  revised effective or last updated date. We encourage you to
                  review this page periodically.
                </p>
              </section>

              <section id="contact" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>13. Contact Us</h2>
                <p className={paragraphClass}>
                  If you have questions, concerns, or requests relating to this
                  Privacy Policy or the handling of your personal information,
                  please contact us:
                </p>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mt-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">
                    InversEra
                  </h3>
                  <div className="space-y-3 text-slate-600">
                    <p>
                      <span className="font-medium text-slate-800">
                        Location:
                      </span>{" "}
                      Singapore
                    </p>
                    <p>
                      <span className="font-medium text-slate-800">Email:</span>{" "}
                      <a
                        href="mailto:sheetal@inversera.com"
                        className="text-teal-600 hover:underline"
                      >
                        sheetal@inversera.com
                      </a>
                    </p>
                    <p>
                      <span className="font-medium text-slate-800">
                        Website:
                      </span>{" "}
                      <a
                        href="https://inversera.com"
                        className="text-teal-600 hover:underline"
                      >
                        inversera.com
                      </a>
                    </p>
                  </div>
                </div>
              </section>

              <div className="border-t border-slate-200 pt-8 mt-12">
                <p className="text-sm text-slate-500">
                  By continuing to use our website, you acknowledge that you
                  have read this Privacy Policy. Where consent is required under
                  applicable law, we will seek it through appropriate
                  mechanisms.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
