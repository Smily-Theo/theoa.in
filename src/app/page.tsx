import fs from "fs";
import path from "path";
import { portfolio } from "@/data/portfolio";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { IntroAnimation } from "@/components/intro/IntroAnimation";
import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Certifications } from "@/components/sections/Certifications";
import { InviteKart } from "@/components/sections/InviteKart";
import { Contact } from "@/components/sections/Contact";

function checkPublicAsset(relativePath: string): boolean {
  const cleanPath = relativePath.startsWith("/")
    ? relativePath.slice(1)
    : relativePath;
  const fullPath = path.join(process.cwd(), "public", cleanPath);
  return fs.existsSync(fullPath);
}

export default function HomePage() {
  const hasPortrait = checkPublicAsset(portfolio.personal.photo);
  const hasResume = checkPublicAsset(portfolio.personal.resume);

  return (
    <MotionProvider>
      <SmoothScrollProvider>
        <div className="relative min-h-screen bg-background bg-noise text-text-primary">
          <IntroAnimation />
          <ScrollProgress />
          <Navbar hasResume={hasResume} />

          <main>
            <Hero hasPortrait={hasPortrait} hasResume={hasResume} />
            <Marquee />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <Certifications />
            <InviteKart />
            <Contact />
          </main>
        </div>
      </SmoothScrollProvider>
    </MotionProvider>
  );
}
