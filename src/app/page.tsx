import type { Metadata } from "next";

import Challenges from "@/components/home/challenges";
import Contact from "@/components/home/contact";
import Hero from "@/components/home/hero";
import Industries from "@/components/home/industries";
import OurApproach from "@/components/home/our-approach";
import OurStory from "@/components/home/our-story";
import ProactiveIT from "@/components/home/proactive-it";
import Services from "@/components/home/services";
import WhyInversEra from "@/components/home/why-inversera";

export const metadata: Metadata = {
  title: "InversEra | IT Services, Engineering & Cloud Solutions",
  description:
    "InversEra helps businesses accelerate technology transformation through IT staffing and team augmentation, engineering services, cloud solutions and migration, and managed IT services. Build, scale, and manage technology with confidence.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "InversEra | Your Partner in Proactive IT Solutions",
    description:
      "Empower your business with InversEra's technology expertise. From IT staffing and software engineering to cloud transformation and managed IT services, we help businesses innovate, scale, and stay ahead.",
    url: "https://inversera.com/",
    siteName: "InversEra",
    type: "website",
    images: [
      {
        url: "https://inversera.com/ie.svg",
        width: 1200,
        height: 630,
        alt: "InversEra - IT Services and Technology Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InversEra | IT Services & Technology Solutions",
    description:
      "Proactive IT solutions, engineering expertise, cloud transformation, and technology talent to help your business grow.",
    images: ["https://inversera.com/ie.svg"],
  },
};

export default function Home() {
  return (
    <main className="w-full min-w-0">
      <Hero />
      <ProactiveIT />
      <Challenges />
      <Services />
      <OurApproach />
      <WhyInversEra />
      <Industries />
      <OurStory />
      <Contact />
    </main>
  );
}
