import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | InversEra",
  description:
    "Read the Terms of Use governing access to and use of the InversEra website, content, and online services.",
  alternates: {
    canonical: "https://inversera.com/terms/",
  },
};

const sections = [
  { id: "acceptance", title: "1. Acceptance of Terms" },
  { id: "about-inversera", title: "2. About InversEra" },
  { id: "website-use", title: "3. Permitted Website Use" },
  { id: "prohibited", title: "4. Prohibited Activities" },
  { id: "services", title: "5. Services and Information" },
  { id: "intellectual-property", title: "6. Intellectual Property" },
  { id: "user-submissions", title: "7. User Submissions and Enquiries" },
  { id: "third-party", title: "8. Third-Party Websites and Services" },
  { id: "disclaimer", title: "9. Disclaimer of Warranties" },
  { id: "liability", title: "10. Limitation of Liability" },
  { id: "indemnification", title: "11. Indemnification" },
  { id: "privacy", title: "12. Privacy" },
  { id: "availability", title: "13. Website Availability and Changes" },
  { id: "termination", title: "14. Suspension and Termination" },
  { id: "governing-law", title: "15. Governing Law and Jurisdiction" },
  { id: "changes", title: "16. Changes to These Terms" },
  { id: "contact", title: "17. Contact Us" },
];

const headingClass =
  "text-xl md:text-2xl font-semibold text-slate-900 tracking-tight mb-4";

const paragraphClass = "text-slate-600 leading-7 mb-4";

const listClass = "list-disc pl-6 space-y-2 text-slate-600 leading-7 mb-4";

export default function TermsOfUsePage() {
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
              Terms of Use
            </h1>
            <p className="text-lg text-slate-300 leading-8">
              These terms govern your access to and use of the InversEra
              website. Please read them carefully before using our website or
              its content.
            </p>
            <p className="text-sm text-slate-400 mt-6">
              Last updated: December 9, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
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
              <section id="acceptance" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>1. Acceptance of Terms</h2>
                <p className={paragraphClass}>
                  Welcome to InversEra. These Terms of Use ("Terms") govern your
                  access to and use of our website, https://inversera.com,
                  including its pages, content, features, and related online
                  resources.
                </p>
                <p className={paragraphClass}>
                  By accessing or using this website, you acknowledge that you
                  have read, understood, and agree to be bound by these Terms.
                  If you do not agree with any part of these Terms, please
                  discontinue using the website.
                </p>
                <p className={paragraphClass}>
                  These Terms apply to website visitors, prospective clients,
                  business partners, and other individuals accessing our
                  website.
                </p>
              </section>

              <section id="about-inversera" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>2. About InversEra</h2>
                <p className={paragraphClass}>
                  InversEra is an IT services and technology solutions company
                  based in Singapore, providing technology-related services and
                  solutions, which may include software engineering, IT staffing
                  and team augmentation, technology consulting, and related
                  engineering services.
                </p>
                <p className={paragraphClass}>
                  Information on this website is provided to help visitors
                  understand our company, capabilities, service offerings, and
                  areas of expertise.
                </p>
              </section>

              <section id="website-use" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>3. Permitted Website Use</h2>
                <p className={paragraphClass}>
                  You may access and use this website for lawful purposes,
                  including:
                </p>
                <ul className={listClass}>
                  <li>Learning about InversEra and its services.</li>
                  <li>
                    Exploring potential business and technology partnerships.
                  </li>
                  <li>Submitting legitimate business enquiries.</li>
                  <li>Requesting information or consultations.</li>
                  <li>
                    Accessing publicly available company information and
                    resources.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  You agree to use the website responsibly and in a manner that
                  does not interfere with its operation or the rights of others.
                </p>
              </section>

              <section id="prohibited" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>4. Prohibited Activities</h2>
                <p className={paragraphClass}>
                  You must not use this website to:
                </p>
                <ul className={listClass}>
                  <li>
                    Violate any applicable law, regulation, or legal
                    requirement.
                  </li>
                  <li>
                    Attempt unauthorized access to our systems, servers,
                    infrastructure, or data.
                  </li>
                  <li>
                    Introduce malicious software, viruses, scripts, or other
                    harmful code.
                  </li>
                  <li>
                    Disrupt, damage, overload, or interfere with website
                    functionality or availability.
                  </li>
                  <li>
                    Scrape, harvest, or collect website data through automated
                    means in a manner that violates applicable laws or these
                    Terms.
                  </li>
                  <li>
                    Copy, reproduce, distribute, or exploit website content
                    without appropriate authorization.
                  </li>
                  <li>
                    Misrepresent your identity or submit false, misleading, or
                    fraudulent information.
                  </li>
                  <li>
                    Use the website to distribute spam, unsolicited
                    communications, or unlawful content.
                  </li>
                  <li>
                    Attempt to reverse engineer, probe, or compromise website
                    security.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  We reserve the right to investigate suspected misuse and take
                  appropriate action where necessary.
                </p>
              </section>

              <section id="services" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>5. Services and Information</h2>
                <p className={paragraphClass}>
                  The descriptions of services, technologies, capabilities, and
                  solutions presented on this website are provided for general
                  informational and promotional purposes.
                </p>
                <p className={paragraphClass}>
                  While we make reasonable efforts to keep website information
                  accurate and current, we do not guarantee that all
                  descriptions, specifications, pricing references,
                  availability, or other information will always be complete,
                  accurate, or up to date.
                </p>
                <p className={paragraphClass}>
                  Information published on this website does not constitute a
                  binding offer, service commitment, or contractual obligation.
                </p>
                <p className={paragraphClass}>
                  Any actual engagement, project, staffing arrangement,
                  consulting assignment, or other professional service provided
                  by InversEra will be subject to a separate written agreement,
                  statement of work, proposal, or other mutually agreed
                  contractual documentation.
                </p>
              </section>

              <section
                id="intellectual-property"
                className="mb-12 scroll-mt-24"
              >
                <h2 className={headingClass}>6. Intellectual Property</h2>
                <p className={paragraphClass}>
                  Unless otherwise stated, all content and materials available
                  on this website are owned by or licensed to InversEra and are
                  protected by applicable intellectual property laws.
                </p>
                <p className={paragraphClass}>
                  This includes, but is not limited to:
                </p>
                <ul className={listClass}>
                  <li>Company name, logo, branding, and visual identity.</li>
                  <li>Website design, layouts, graphics, and illustrations.</li>
                  <li>
                    Text, articles, descriptions, and other written content.
                  </li>
                  <li>
                    Original software, code, and technical materials published
                    on the website.
                  </li>
                  <li>Other proprietary materials and resources.</li>
                </ul>
                <p className={paragraphClass}>
                  You may view and access website content for personal or
                  internal business reference. You must not reproduce, modify,
                  republish, distribute, commercially exploit, or create
                  derivative works from our content without prior written
                  permission, except where permitted by applicable law.
                </p>
                <p className={paragraphClass}>
                  Third-party names, trademarks, logos, and product references
                  remain the property of their respective owners.
                </p>
              </section>

              <section id="user-submissions" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>
                  7. User Submissions and Enquiries
                </h2>
                <p className={paragraphClass}>
                  When you submit information through our website, including
                  contact forms, service enquiries, partnership proposals, or
                  recruitment applications, you represent that:
                </p>
                <ul className={listClass}>
                  <li>
                    The information you provide is accurate to the best of your
                    knowledge.
                  </li>
                  <li>
                    You have the right to provide the submitted information.
                  </li>
                  <li>
                    Your submission does not violate the rights of any third
                    party or applicable laws.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  Please do not submit confidential, proprietary, sensitive, or
                  commercially restricted information through general website
                  enquiry forms unless we have expressly requested it and
                  appropriate arrangements are in place.
                </p>
                <p className={paragraphClass}>
                  Submitting an enquiry does not create a client relationship,
                  partnership, employment relationship, or other contractual
                  relationship with InversEra.
                </p>
                <p className={paragraphClass}>
                  We will handle personal information submitted through our
                  website in accordance with our Privacy Policy.
                </p>
              </section>

              <section id="third-party" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>
                  8. Third-Party Websites and Services
                </h2>
                <p className={paragraphClass}>
                  Our website may include links to third-party websites,
                  platforms, software, or services for convenience and
                  informational purposes.
                </p>
                <p className={paragraphClass}>
                  These third-party resources operate independently and may be
                  subject to their own terms, conditions, and privacy policies.
                </p>
                <p className={paragraphClass}>
                  InversEra does not control or endorse all third-party websites
                  and is not responsible for their content, availability,
                  security, or business practices.
                </p>
                <p className={paragraphClass}>
                  Your use of third-party websites and services is at your own
                  discretion and subject to their respective terms.
                </p>
              </section>

              <section id="disclaimer" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>9. Disclaimer of Warranties</h2>
                <p className={paragraphClass}>
                  This website and its content are provided on an "as is" and
                  "as available" basis, to the maximum extent permitted by
                  applicable law.
                </p>
                <p className={paragraphClass}>
                  InversEra makes no representation or warranty, express or
                  implied, regarding:
                </p>
                <ul className={listClass}>
                  <li>
                    The accuracy, completeness, or reliability of website
                    information.
                  </li>
                  <li>
                    The uninterrupted or error-free availability of the website.
                  </li>
                  <li>
                    The absence of viruses, vulnerabilities, or other harmful
                    components.
                  </li>
                  <li>
                    The suitability of website information for any particular
                    business or technical purpose.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  Nothing in these Terms excludes any warranty or right that
                  cannot lawfully be excluded under applicable law.
                </p>
              </section>

              <section id="liability" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>10. Limitation of Liability</h2>
                <p className={paragraphClass}>
                  To the maximum extent permitted by applicable law, InversEra,
                  its directors, employees, representatives, and affiliates
                  shall not be liable for indirect, incidental, special,
                  consequential, or punitive damages arising from or relating to
                  your use of, or inability to use, this website.
                </p>
                <p className={paragraphClass}>
                  This includes, without limitation:
                </p>
                <ul className={listClass}>
                  <li>Loss of profits, revenue, or business opportunities.</li>
                  <li>Loss or corruption of data.</li>
                  <li>Business interruption or operational disruption.</li>
                  <li>Reliance on information published on the website.</li>
                  <li>Issues arising from third-party websites or services.</li>
                  <li>
                    Unauthorized access to or alteration of information, where
                    not otherwise prohibited by law.
                  </li>
                </ul>
                <p className={paragraphClass}>
                  Nothing in these Terms excludes or limits liability for fraud,
                  wilful misconduct, or any other liability that cannot legally
                  be excluded or limited under applicable law.
                </p>
              </section>

              <section id="indemnification" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>11. Indemnification</h2>
                <p className={paragraphClass}>
                  To the extent permitted by applicable law, you agree to
                  indemnify and hold harmless InversEra, its directors,
                  employees, and representatives from third-party claims,
                  liabilities, damages, and reasonable expenses arising directly
                  from your unlawful use of the website, violation of these
                  Terms, or infringement of another party's rights.
                </p>
              </section>

              <section id="privacy" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>12. Privacy</h2>
                <p className={paragraphClass}>
                  Your use of this website may involve the collection and
                  processing of personal information.
                </p>
                <p className={paragraphClass}>
                  Our handling of personal information is governed by our
                  Privacy Policy, which explains the information we collect, how
                  we use it, and the choices available to you.
                </p>
                <p className={paragraphClass}>
                  Please review our{" "}
                  <a href="/privacy/" className="text-teal-600 hover:underline">
                    Privacy Policy
                  </a>{" "}
                  for further information.
                </p>
              </section>

              <section id="availability" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>
                  13. Website Availability and Changes
                </h2>
                <p className={paragraphClass}>
                  We may update, modify, suspend, or discontinue any part of our
                  website, including its features, content, or functionality, at
                  any time without prior notice.
                </p>
                <p className={paragraphClass}>
                  We do not guarantee continuous website availability and may
                  temporarily restrict access for maintenance, upgrades,
                  security improvements, or operational reasons.
                </p>
              </section>

              <section id="termination" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>14. Suspension and Termination</h2>
                <p className={paragraphClass}>
                  We reserve the right to restrict, suspend, or terminate access
                  to our website, without prior notice, where we reasonably
                  believe that a user has violated these Terms, engaged in
                  unlawful activity, or created a security or operational risk.
                </p>
                <p className={paragraphClass}>
                  Any provisions of these Terms that by their nature should
                  survive termination will continue to apply, including
                  intellectual property rights, disclaimers, limitations of
                  liability, and indemnification provisions, to the extent
                  permitted by law.
                </p>
              </section>

              <section id="governing-law" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>
                  15. Governing Law and Jurisdiction
                </h2>
                <p className={paragraphClass}>
                  These Terms shall be governed by and interpreted in accordance
                  with the laws of Singapore, without regard to conflict of law
                  principles.
                </p>
                <p className={paragraphClass}>
                  Subject to applicable laws, the courts of Singapore shall have
                  jurisdiction over disputes arising out of or in connection
                  with these Terms or your use of this website.
                </p>
              </section>

              <section id="changes" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>16. Changes to These Terms</h2>
                <p className={paragraphClass}>
                  We may revise these Terms from time to time to reflect changes
                  in our business, website functionality, services, or
                  applicable legal requirements.
                </p>
                <p className={paragraphClass}>
                  Updated versions will be published on this page with a revised
                  "Last updated" date.
                </p>
                <p className={paragraphClass}>
                  Your continued use of the website after changes are published
                  constitutes acceptance of the revised Terms, to the extent
                  permitted by applicable law.
                </p>
              </section>

              <section id="contact" className="mb-12 scroll-mt-24">
                <h2 className={headingClass}>17. Contact Us</h2>
                <p className={paragraphClass}>
                  If you have questions regarding these Terms of Use or require
                  further clarification, please contact us:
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
                  Thank you for visiting InversEra. We appreciate your interest
                  in our company and services.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
