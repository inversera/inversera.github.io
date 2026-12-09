import Image from "next/image";
import siteData from "../../data/data.json";
import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  Gem,
  Lightbulb,
  Users,
} from "lucide-react";

type TextPart = {
  text: string;
  highlight: boolean;
};

type Action = {
  label: string;
  href: string;
  icon?: string;
  variant?: string;
};

type WhyCard = {
  title: string;
  description: string;
  icon: string;
  href: string;
};

type WhyInversEraData = {
  id: string;
  name: string;
  eyebrow: string;
  heading: {
    text: string;
    parts: TextPart[];
  };
  description: string;
  actions: Action[];
  cards: WhyCard[];
  visual: {
    type: string;
    description: string;
  };
};

type PageData = {
  sections?: WhyInversEraData[];
  home?: {
    sections?: WhyInversEraData[];
  };
  whyInversEra?: WhyInversEraData;
};

const pageData = siteData as PageData;

const sectionData =
  pageData.whyInversEra ??
  pageData.sections?.find((section) => section.id === "why-inversera") ??
  pageData.home?.sections?.find((section) => section.id === "why-inversera");

const VISUAL_IMAGE = "/home/why-inversera.webp";

function FeatureIcon({ name }: { name: string }) {
  const props = {
    size: 25,
    strokeWidth: 2,
    "aria-hidden": true as const,
    focusable: false as const,
  };

  switch (name) {
    case "users":
      return <Users {...props} />;

    case "gem":
      return <Gem {...props} />;

    case "lightbulb":
      return <Lightbulb {...props} />;

    case "chart-no-axes-column-increasing":
      return <ChartNoAxesColumnIncreasing {...props} />;

    default:
      return <Users {...props} />;
  }
}

export default function WhyInversEra() {
  if (!sectionData) return null;

  const action = sectionData.actions?.[0];
  const cards = sectionData.cards ?? [];

  return (
    <section
      id="why-inversera"
      aria-labelledby="why-inversera-heading"
      className="home-section section--navy relative isolate overflow-hidden"
    >
      {/* Full-width decorative background image */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <Image
          src={VISUAL_IMAGE}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="object-cover object-[65%_center]"
        />

        {/* Protect text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06244b] via-[#06244b]/95 to-[#06244b]/65" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#06244b]/80 via-transparent to-[#06244b]/30" />

        {/* Additional mobile contrast */}
        <div className="absolute inset-0 bg-[#06244b]/30 lg:hidden" />
      </div>

      <div className="container relative z-10">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 py-2 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          {/* Main content */}
          <div className="min-w-0">
            <p className="eyebrow eyebrow--light">{sectionData.eyebrow}</p>

            <h2
              id="why-inversera-heading"
              className="heading-2 heading--wide text-white"
            >
              {sectionData.heading.parts.map((part, index) => (
                <span key={`${part.text}-${index}`}>
                  {index > 0 ? " " : ""}
                  {part.highlight ? (
                    <span className="text-accent">{part.text}</span>
                  ) : (
                    part.text
                  )}
                </span>
              ))}
            </h2>

            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/85 sm:text-base">
              {sectionData.description}
            </p>

            {action && (
              <div className="mt-6">
                <a href={action.href} className="btn btn-secondary btn--large">
                  {action.label}
                  {action.icon === "arrow-right" && (
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      focusable="false"
                    />
                  )}
                </a>
              </div>
            )}
          </div>

          {/* Technology partner feature cards */}
          {cards.length > 0 && (
            <div
              className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
              aria-label="Why choose InversEra"
            >
              {cards.map((card) => (
                <a
                  key={card.title}
                  href={card.href}
                  className="group flex min-w-0 flex-col rounded-xl border border-cyan-300/25 bg-[#07345e]/85 p-4 text-white shadow-sm transition-colors duration-200 hover:border-cyan-300/60 hover:bg-[#0a416e]"
                >
                  <span className="mb-3 flex size-10 shrink-0 items-center justify-center rounded-lg bg-cyan-400/15 text-cyan-300">
                    <FeatureIcon name={card.icon} />
                  </span>

                  <h3 className="text-sm leading-snug font-bold text-white">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    {card.description}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">
                    Learn more
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      focusable="false"
                    />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
