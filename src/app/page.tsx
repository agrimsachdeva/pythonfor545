import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { TutorialOverview } from "@/components/TutorialOverview";
import { ProgressStats } from "@/components/ProgressStats";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ProgressStats />
      <TutorialOverview />
    </div>
  );
}
