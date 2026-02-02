import type { Metadata } from "next";
import Script from "next/script";
import { space_grotesk } from "@/app/lib/fonts";
import "@/app/styles/globals.css";
import Footer from "@/app/components/footer";
import { Toaster } from "@/app/components/ui/toaster";
import NavBar from "@/app/components/navigation/nav-bar";

import StackedDialogDemo from "./components/StackedDialogDemo";

export const metadata: Metadata = {
  title: {
    template: "%s | Rahul Jangir Work",
    default: "Rahul Jangir Work",
  },
  description:
    "खम्माघणी! I'm Rahul Jangir — an Infrastructure & Software Engineer from Rajasthan. I manage machines, automate deployments, and build scalable systems.",
  keywords: [
    "infrastructure engineer",
    "software engineer",
    "DevOps",
    "Linux",
    "Docker",
    "Kubernetes",
    "CI/CD",
    "AWS",
    "Next.js",
    "Angular",
    "Rahul Jangir",
    "Rajasthan",
  ],
  authors: [{ name: "Rahul Jangir" }],
  creator: "Rahul Jangir",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rahuljangir.work",
    siteName: "Rahul's Work",
    title: "Rahul Jangir - Infrastructure & Software Engineer",
    description: "Explore the work of Rahul Jangir — Infrastructure & Software Engineer from Rajasthan. DevOps, deployments, and full-stack development.",
    images: [
      {
        url: "https://rahuljangir.work/assets/profile-image.jpg", // Replace with actual image path
        width: 1200,
        height: 630,
        alt: "Rahul Jangir profile image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Jangir - Infrastructure & Software Engineer",
    description: "Explore the projects and skills of Rahul Jangir — Infrastructure & Software Engineer from Rajasthan.",
    images: [
      "https://rahuljangir.work/assets/profile-image.jpg", // Replace with actual image path
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <head>
        {/* ── Cloudflare Web Analytics ── */}
        <Script
          id="cf-analytics"
          strategy="afterInteractive"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token":"6895340ad87d47529dd6ed688fe0240b"}'
        />
        {/* ─────────────────────────────── */}
      </head>
      <body
        className={`${space_grotesk.className} antialiased bg-primary sm:custom-gradient custom-scrollbar flex flex-col min-h-screen`}
      >
        <main style={{ backgroundImage: `url('/assets/grainy-texture.png')` }}>
          <NavBar />
          {children}
          <Footer />
        </main>

        {/* BOTTOM-LEFT Stacked Dialog */}
        <div className="fixed bottom-4 left-4 z-50">
          <StackedDialogDemo />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
