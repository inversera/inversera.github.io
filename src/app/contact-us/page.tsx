import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  Clock3,
  Globe2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | InversEra – Let's Talk IT",
  description:
    "Get in touch with InversEra for managed IT services, cloud solutions, IT consulting and technology support. Visit our Singapore office or contact our team.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Contact InversEra | Let's Start a Conversation",
    description:
      "Connect with InversEra for smarter IT solutions and business technology support.",
    url: "/contact-us/",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - Contact Us",
      },
    ],
  },
};

const office = {
  city: "Singapore",
  address: "331 North Bridge Road #22-01/06, Odeon Towers, Singapore 188720",
  locationURL: "North Bridge Road, Odeon Towers, Singapore 188720",
  email: "sheetal@inversera.com",
  cell: "+6587975001",
};

const whatsappMessage =
  "Hello InversEra Team, I would like to know more about your IT services and solutions. Could you please get in touch with me to discuss my requirements?";

const whatsappURL = `https://wa.me/${office.cell.replace(
  /\D/g,
  "",
)}?text=${encodeURIComponent(whatsappMessage)}`;

const mapsURL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  office.locationURL,
)}`;

const mapEmbedURL = `https://maps.google.com/maps?q=${encodeURIComponent(
  office.locationURL,
)}&output=embed`;

export default function ContactPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f2f9fc]">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#0aa6b5]/10 blur-3xl" />
        <div className="absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#0b2e63]/5 blur-3xl" />

        <div className="container relative py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow--accent">GET IN TOUCH</p>

            <h1 className="heading-1 heading--wide mt-3">
              Let's Start a Conversation.
              <span className="text-accent"> We're Here to Help.</span>
            </h1>

            <p className="lead mt-6 max-w-2xl">
              Whether you're looking to transform your IT infrastructure,
              strengthen your technology capabilities, or simply need expert
              advice, we'd love to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn--large"
              >
                <MessageCircle size={19} />
                Chat with Us
                <ArrowUpRight size={17} />
              </a>

              <a href="#office" className="btn btn-secondary btn--large">
                Find Our Office
                <ArrowRight size={17} />
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#d7e7f0] pt-8 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <span className="icon-bubble">
                <Globe2 />
              </span>
              <div>
                <p className="mb-0 text-sm font-bold text-[#0b2e63]">
                  Our Location
                </p>
                <p className="mb-0 text-sm text-[#526b8b]">Singapore</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="icon-bubble">
                <Mail />
              </span>
              <div>
                <p className="mb-0 text-sm font-bold text-[#0b2e63]">
                  Email Us
                </p>
                <a href={`mailto:${office.email}`} className="text-sm">
                  {office.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="icon-bubble">
                <Phone />
              </span>
              <div>
                <p className="mb-0 text-sm font-bold text-[#0b2e63]">Call Us</p>
                <a href={`tel:${office.cell}`} className="text-sm">
                  {office.cell}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact and Office */}
      <section id="office" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">OUR OFFICE</p>
            <h2 className="heading-2">
              Connect with <span className="text-accent">InversEra</span>
            </h2>
            <p className="section-intro">
              We believe great partnerships begin with a conversation. Reach out
              to our team through your preferred channel or visit our Singapore
              office.
            </p>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="flex flex-col gap-5">
              <div className="card card--plain">
                <div className="flex items-start gap-4">
                  <span className="icon-bubble shrink-0">
                    <MapPin />
                  </span>
                  <div className="min-w-0">
                    <p className="eyebrow mb-2">OUR LOCATION</p>
                    <h3 className="heading-3 mb-2">InversEra – Singapore</h3>
                    <p className="mb-3 text-sm leading-7 text-[#526b8b]">
                      {office.address}
                    </p>
                    <a
                      href={mapsURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold"
                    >
                      Get Directions
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="card card--plain">
                <div className="flex items-start gap-4">
                  <span className="icon-bubble shrink-0">
                    <Mail />
                  </span>
                  <div>
                    <p className="eyebrow mb-2">EMAIL</p>
                    <h3 className="heading-3 mb-2">Drop Us a Message</h3>
                    <p className="mb-2 text-sm text-[#526b8b]">
                      Have a question or a project in mind? Write to us.
                    </p>
                    <a href={`mailto:${office.email}`} className="font-bold">
                      {office.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="card card--plain">
                <div className="flex items-start gap-4">
                  <span className="icon-bubble shrink-0">
                    <Phone />
                  </span>
                  <div>
                    <p className="eyebrow mb-2">PHONE & WHATSAPP</p>
                    <h3 className="heading-3 mb-2">Let's Talk</h3>
                    <p className="mb-2 text-sm text-[#526b8b]">
                      Speak with our team directly about your requirements.
                    </p>
                    <a href={`tel:${office.cell}`} className="font-bold">
                      {office.cell}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-[#d7e7f0] bg-[#f5fbfd] shadow-[0_8px_28px_rgba(11,46,99,0.07)]">
              <div className="flex items-center justify-between gap-3 p-5">
                <div>
                  <p className="eyebrow mb-1">FIND US</p>
                  <h3 className="heading-3">Singapore Office</h3>
                </div>
                <span className="pill">
                  <MapPin size={14} />
                  Singapore
                </span>
              </div>

              <div className="relative min-h-[320px] flex-1 bg-[#eaf5f8]">
                <iframe
                  title="InversEra Singapore office location"
                  src={mapEmbedURL}
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    position: "absolute",
                    inset: 0,
                    minHeight: "320px",
                  }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="flex items-center justify-between gap-3 p-4">
                <p className="mb-0 text-sm text-[#526b8b]">
                  Odeon Towers, North Bridge Road, Singapore
                </p>
                <a
                  href={mapsURL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-bold"
                >
                  Open Map
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="section section--navy relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#0aa6b5]/20 blur-3xl" />

        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-white/10 text-[#26c5d0]">
              <MessageCircle size={30} />
            </span>

            <p className="eyebrow eyebrow--light">LET'S MAKE IT HAPPEN</p>

            <h2 className="heading-2">
              Your Next Big Idea Starts with a Conversation.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-white/75">
              Tell us what you're looking to achieve. Our team is ready to
              explore how the right technology can move your business forward.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsappURL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent btn--large"
              >
                <MessageCircle size={19} />
                Start a WhatsApp Conversation
                <ArrowUpRight size={17} />
              </a>

              <a
                href={`mailto:${office.email}?subject=${encodeURIComponent(
                  "Business Enquiry - InversEra",
                )}`}
                className="btn btn-secondary btn--large"
              >
                Email Our Team
                <ArrowRight size={17} />
              </a>
            </div>

            <p className="mt-6 text-sm text-white/60">
              Straightforward conversations. Practical solutions. Technology
              that works for you.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
