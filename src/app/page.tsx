import { HomeContent } from "@/app/home-content";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <CustomCursor />
      <Navbar />
      <main className="relative">
        <HomeContent />
      </main>
      <Footer />
    </>
  );
}
