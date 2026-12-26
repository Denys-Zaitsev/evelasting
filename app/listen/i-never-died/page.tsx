import type { Metadata } from "next";
import SmartLinksPage from "../../components/SmartLinks/SmartLinksPage";

const title = "I NEVER DIED | Evelasting";
const description = "Listen to I NEVER DIED by Evelasting on your favorite music platform.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/listen/i-never-died" },
  openGraph: { type: "website", title, url: "/listen/i-never-died", description, siteName: "Evelasting", images: [{ url: "/smartlinks/i-never-died.jpg", width: 1200, height: 1200, alt: "I NEVER DIED cover art" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/smartlinks/i-never-died.jpg"] },
};
export default function Page(){ return <SmartLinksPage mode="release" />; }
