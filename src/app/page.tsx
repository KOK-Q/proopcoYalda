import { Header } from "@/components/Header/Header";
import { HeroSection } from "@/components/HeroSection/HeroSection";
import { VideoSection } from "@/components/VideoSection/VideoSection";
import { FortuneSection } from "@/components/FortuneSection/FortuneSection";
import { Footer } from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <VideoSection />
        <FortuneSection />
      </main>
      <Footer />
    </>
  );
}
