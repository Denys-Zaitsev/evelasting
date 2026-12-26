import Navbar from "../Navbar";
import Footer from "../Footer";
import SmartLinks from "./SmartLinks";

export default function SmartLinksPage({ mode }: { mode: "artist" | "release" }) {
  return (
    <main id="main-content" className="smartlinks-page">
      <Navbar />
      <SmartLinks mode={mode} />
      <Footer />
    </main>
  );
}
