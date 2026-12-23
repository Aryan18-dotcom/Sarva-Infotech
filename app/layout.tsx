import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sarvainfotech.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sarva Infotech Development Studio — Technology, thoughtfully crafted.",
    template: "%s | Sarva Infotech"
  },
  description:
    "Sarva is an independent software development studio by Aryan Chheda and Shivam Prajapati. We design and build custom business software, SaaS applications, websites and digital products.",
  applicationName: "Sarva Infotech",
  keywords: [
    "Sarva Infotech", "custom software development", "SaaS development",
    "web application development", "business software", "restaurant POS software",
    "software development studio", "India", "Sarva Infotech Development Studio", "Aryan Chheda & Shivam Prajapati", "Sarva Infotech India",
    "custom software development India", "SaaS development India", "web application development India", "business software India", "restaurant POS software India",
    "Sarva Infotech Ahemdabad", "Sarva Infotech Ahmedabad India", "Sarva Infotech Ahmedabad India Aryan Chheda & Shivam Prajapati"
  ],
  authors: [{ name: "Aryan Chheda & Shivam Prajapati" }],
  creator: "Sarva Infotech",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Sarva Infotech",
    title: "Sarva Infotech Development Studio — Technology, thoughtfully crafted.",
    description: "Independent software development studio. Thoughtful engineering for ambitious businesses.",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Sarva Infotech" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarva Infotech Development Studio — Technology, thoughtfully crafted.",
    description: "Custom software, SaaS applications and digital experiences.",
    images: ["/og-image.svg"]
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f1e9",
  colorScheme: "light"
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareCompany",
  name: "Sarva Infotech",
  url: siteUrl,
  email: "aryanchheda18@gmail.com",
  telephone: "+917021358411",
  description: "Independent software development studio building custom software, SaaS applications and digital products.",
  foundingDate: "2026",
  founder: [
    { "@type": "Person", name: "Aryan Chheda" },
    { "@type": "Person", name: "Shivam Prajapati" }
  ],
  areaServed: "Worldwide",
  knowsAbout: ["Custom software development", "SaaS applications", "Web development", "Restaurant POS systems"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
