import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { Leaderboard } from "@/components/leaderboard";
import { ApiBlock, Cta, Footer, Journey, Marquee } from "@/components/sections";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <Marquee />
        <Leaderboard />
        <Journey />
        <ApiBlock />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
