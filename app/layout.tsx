import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

const siteUrl = "https://srilakshmi.dev";
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Srilakshmi Sripathi",
  url: "https://srilakshmi.dev",
  sameAs: [
    "https://github.com/SrilakshmiSripathi",
    "https://www.linkedin.com/in/srilakshmisripathi/",
    "https://hashnode.com/@SrilakshmiSripathi",
  ],
  jobTitle: "Full-Stack Software Engineer · Research Data Engineer",
  description:
    "Full-Stack Software Engineer at Indeed · Hardware Sub-bench Audio Test Engineer at Ford · Research Data Engineer at Oakland University — now unifying the three into AI infrastructure & platform engineering. MS in CS · Indianapolis, IN.",
  alumniOf: { "@type": "CollegeOrUniversity", name: "Oakland University" },
  knowsAbout: ["Kubernetes", "Ansible", "Terraform", "GPU/HPC", "AI Infrastructure", "Platform Engineering", "Data Engineering", "MLOps", "SLURM", "Weaviate", "FastAPI"],
  address: { "@type": "PostalAddress", addressLocality: "Indianapolis", addressRegion: "IN", addressCountry: "US" },
};
const title = "Srilakshmi Sripathi — Full-Stack Software Engineer · Research Data Engineer";
const description =
  "Full-Stack Software Engineer at Indeed · Hardware Sub-bench Audio Test Engineer at Ford · Research Data Engineer at Oakland University — now unifying the three into AI infrastructure & platform engineering. Re-entering the job market January 2027 · Indianapolis, IN.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Srilakshmi Sripathi",
  },
  description,
  keywords: [
    "Full-Stack Software Engineer",
    "Research Data Engineer",
    "Platform Engineer",
    "Kubernetes Engineer",
    "GPU/HPC",
    "MLOps",
    "SLURM",
    "Apptainer",
    "Weaviate",
    "FastAPI",
    "NVIDIA",
    "CKA",
    "Srilakshmi Sripathi",
  ],
  authors: [{ name: "Srilakshmi Sripathi" }],
  creator: "Srilakshmi Sripathi",
  publisher: "Srilakshmi Sripathi",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Srilakshmi Sripathi",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0b1e3a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "e7bb14d1caed435ba50de37357e2d130"}'
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
