import type { Metadata } from "next";
import AutomationCalculator from "@/components/AutomationCalculator";

const title = "Is This Process Worth Automating? Free Calculator";
const description =
  "Work out what a repetitive task costs per year (hours × rate × 52) and answer four questions to see whether automation or an AI agent makes sense, or a simpler fix is enough.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/automation-calculator" },
  openGraph: { title, description, type: "website", url: "/tools/automation-calculator", images: [{ url: "/og-default.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Automation ROI calculator",
  url: "https://digidog.org/tools/automation-calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  provider: { "@id": "https://digidog.org/#org" },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AutomationCalculator />
    </>
  );
}
