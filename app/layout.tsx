import type React from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prathmesh Karale – Computer Engineer | MERN Developer",
  description:
    "Portfolio of Prathmesh Karale – BE in Computer Engineering. MERN Stack Developer, Java Developer, Full Stack Web Developer based in Pune, India.",
  keywords: [
    "Prathmesh Karale",
    "Computer Engineer",
    "Full Stack Developer",
    "MERN Developer",
    "React Developer",
    "Java Developer",
    "Portfolio",
    "Pune Developer",
  ],
  authors: [{ name: "Prathmesh Karale" }],
  creator: "Prathmesh Karale",
  publisher: "Prathmesh Karale",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-domain.com",
    siteName: "Prathmesh Karale Portfolio",
    title: "Prathmesh Karale – Computer Engineer | Full Stack Developer",
    description:
      "Explore the portfolio of Prathmesh Karale — a passionate Computer Engineering graduate specializing in React, MERN Stack, and modern web development.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portfolio – Prathmesh Karale",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Prathmesh Karale – Full Stack Developer",
    description:
      "Portfolio of Prathmesh Karale – Computer Engineer & MERN Developer.",
    images: ["/og-image.jpg"],
    creator: "@",
  },

  alternates: {
    canonical: "https://your-domain.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />

        <meta name="theme-color" content="#000000" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Structured Data (Schema.org) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Prathmesh Karale",
              jobTitle: "Full Stack Developer",
              description:
                "BE in Computer Engineering. MERN Developer & Java Backend Developer.",
              url: "https://your-domain.com",
              sameAs: [
                "https://www.linkedin.com/in/prathmesh-karale-414a98315/",
              ],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Pune",
                addressRegion: "Maharashtra",
                addressCountry: "India",
              },
              alumniOf: [
                {
                  "@type": "EducationalOrganization",
                  name: "Bachelor of Engineering – Computer Engineering",
                },
              ],
              knowsAbout: [
                "React",
                "Next.js",
                "Node.js",
                "MongoDB",
                "Java",
                "Spring Boot",
                "HTML",
                "CSS",
                "JavaScript",
              ],
            }),
          }}
        />
      </head>

      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
