import siteData from "../../data/data.json";

type FooterLink = {
  label: string;
  href: string;
};

type FooterGroup = {
  title: string;
  links: FooterLink[];
};

type FooterData = {
  brand: string;
  description: string;
  navigationGroups: FooterGroup[];
  legalLinks: FooterLink[];
  copyright: string;
};

type SiteDataShape = {
  footer?: FooterData;
};

const data = siteData as SiteDataShape;
const footerData = data.footer;

/**
 * Responsive, data-driven footer.
 * Server Component — no client-side JavaScript required.
 */
export default function Footer() {
  if (!footerData) return null;

  const copyright = footerData.copyright.replace(
    "{year}",
    String(new Date().getFullYear()),
  );

  return (
    <footer className="section--navy w-full">
      {/* Main Footer */}
      <div className="container grid grid-cols-2 gap-x-5 gap-y-10 py-12 md:gap-x-10 md:gap-y-12 md:py-16 lg:grid-cols-[minmax(15rem,1.35fr)_repeat(3,minmax(0,1fr))] lg:gap-x-12">
        {/* Brand Column */}
        <div className="col-span-2 min-w-0 lg:col-span-1">
          <a
            href="/"
            aria-label={`${footerData.brand} home`}
            className="mb-4 inline-flex items-center text-2xl font-extrabold leading-none tracking-tight !text-white no-underline"
          >
            <span>
              invers<span className="text-[#26c5d0]">Era</span>
            </span>
          </a>

          <p className="mb-0 max-w-xs text-sm leading-7 !text-white/75">
            {footerData.description}
          </p>
        </div>

        {/* Navigation Groups */}
        {footerData.navigationGroups.map((group) => (
          <nav
            key={group.title}
            aria-label={`${group.title} footer navigation`}
            className="min-w-0"
          >
            <h2 className="mb-4 text-sm font-extrabold tracking-wide !text-white">
              {group.title}
            </h2>

            <ul className="m-0 grid list-none gap-3 p-0">
              {group.links.map((link) => (
                <li key={`${link.label}-${link.href}`} className="m-0">
                  <a
                    href={link.href}
                    className="inline-flex text-sm leading-relaxed !text-white/75 no-underline transition-colors duration-200 hover:!text-[#45d4dc] focus-visible:!text-[#45d4dc] motion-reduce:transition-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Footer Bottom */}
      <div className="container flex flex-col items-start justify-between gap-4 border-t border-white/15 py-5 sm:flex-row sm:items-center sm:gap-6">
        <p className="mb-0 text-xs leading-relaxed !text-white/60">
          {copyright}
        </p>

        <nav
          aria-label="Legal navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {footerData.legalLinks.map((link) => (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              className="text-xs !text-white/70 no-underline transition-colors duration-200 hover:!text-[#45d4dc] focus-visible:!text-[#45d4dc] motion-reduce:transition-none"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
