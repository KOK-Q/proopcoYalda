import { Header } from "@/components/Header/Header";
import { HeroSection } from "@/components/HeroSection/HeroSection";
import { VideoSection } from "@/components/VideoSection/VideoSection";
import { FortuneSection } from "@/components/FortuneSection/FortuneSection";
import { Footer } from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col">
      {/* Full-page texture — grows with content, no viewport crop */}
      <div className="page-atmosphere" aria-hidden="true" />

      <Header />
      <main className="relative z-10 flex-1">
        <HeroSection />
        <VideoSection />
        <FortuneSection />
      </main>
      <Footer />
    </div>
  );
}
