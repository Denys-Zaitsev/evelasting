import type { Metadata } from "next";
import SmartLinksPage from "../components/SmartLinks/SmartLinksPage";

const title = "Evelasting | Official Links";
const description = "All official Evelasting music, social profiles and the latest release.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/links" },
  openGraph: { type: "website", title, url: "/links", description, siteName: "Evelasting", images: [{ url: "/smartlinks/avatar-transparent.png", width: 1489, height: 1522, alt: "Evelasting artist artwork" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/smartlinks/avatar-transparent.png"] },
};
export default function Page(){ return <SmartLinksPage mode="artist" />; }
