import { Metadata } from "next";
import ImprintDEClient from "@/app/client-pages/ImprintDEClient";

export const metadata: Metadata = {
  title: "Impressum | DigiDog",
  description: "Impressum der DigiDog LLC gemäß § 5 TMG.",
  alternates: {
    canonical: "/de/impressum",
  },
  openGraph: {
    title: "Impressum | DigiDog",
    description: "Impressum der DigiDog LLC gemäß § 5 TMG.",
    url: "/de/impressum",
    locale: "de_DE",
    type: "website",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default function ImprintPageDE() {
  return <ImprintDEClient />;
}
