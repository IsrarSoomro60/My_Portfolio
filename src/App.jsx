import { MotionConfig } from 'motion/react'
import { Footer, Navbar } from '@/components/layout'
import { useEffect } from "react";

export function AgentHubWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://agenthub-gszn.onrender.com/widget.js";
    script.dataset.agent = "agt_O0Jomxu8gmvfcnPl7QYaKQGx";
    script.async = true;
    document.body.appendChild(script);
    return () => { script.remove(); };
  }, []);
  return null;
}
import {
  About,
  Achievements,
  Contact,
  EducationLeadership,
  Experience,
  Hero,
  Projects,
  Skills,
  TechMarquee,
} from '@/components/sections'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative min-h-screen overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-signal-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">
          <Hero />
          <TechMarquee />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <EducationLeadership />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
