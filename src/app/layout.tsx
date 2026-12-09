import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";

import "./globals.css";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: {
    default: "InversEra | Flexible IT Services & Cloud Solutions",
    template: "%s | InversEra",
  },
  description:
    "Flexible onshore and offshore IT services for staffing, Azure cloud solutions, application development, and managed IT services.",

  applicationName: "InversEra",
  manifest: "/manifest.json",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/ie.svg",
  },

  openGraph: {
    type: "website",
    siteName: "InversEra",
    title: "InversEra | Flexible IT Services & Software Integration",
    description:
      "Access expert IT professionals, flexible onshore and offshore services, and cost-effective software solutions.",
    url: "https://inversera.com/",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white">
        <Header />

        <main className="flex-1 bg-zinc-50">{children}</main>

        <Footer />

        {/* Analytics: defer until after initial page interaction */}
        <Script
          id="gtm"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start':new Date().getTime(),
                event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-MZR5LFF5');
            `,
          }}
        />
      </body>
    </html>
  );
}
