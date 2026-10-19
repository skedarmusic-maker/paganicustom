import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://paganicustomfloripa.com.br"),
  title: "Pagani Custom Floripa | Customização Automotiva e Faróis",
  description: "Especialistas em iluminação automotiva em Florianópolis. Restauração de faróis, aplicação de máscara negra, LEDs, Projetores Bi-LED e DRL.",
  keywords: ["customização automotiva", "Florianópolis", "Pagani Custom", "restauração de faróis", "LED automotivo", "projetor bi-led", "máscara negra"],
  authors: [{ name: "Pagani Custom" }],
  openGraph: {
    title: "Pagani Custom Floripa | Customização Premium",
    description: "Especialistas em customização automotiva em Florianópolis-SC. Qualidade premium e acabamento impecável.",
    url: "https://paganicustomfloripa.com.br/",
    siteName: "Pagani Custom Floripa",
    locale: "pt_BR",
    type: "website",
  },
  alternates: {
    canonical: "https://paganicustomfloripa.com.br/",
  },
  verification: {
    google: "IRgzYgjU7ueUeEUa60nl0iSt6n1nduNMEGWjq18FmZk",
  },
};

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LocalBusinessSchema from "@/components/seo/LocalBusinessSchema";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth bg-black" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WGG6GJJF');
          `}
        </Script>
        {/* End Google Tag Manager */}
        {/* Google Analytics & Ads (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FY0NQNGXKB"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-FY0NQNGXKB');
            gtag('config', 'AW-16883342741');
          `}
        </Script>
        {/* End Google Analytics & Ads */}
      </head>
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased bg-black text-white flex flex-col min-h-screen pt-24`}
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WGG6GJJF"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <LocalBusinessSchema />
        <Navbar />
        <FloatingWhatsApp />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
