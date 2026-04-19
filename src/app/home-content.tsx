import dynamic from "next/dynamic";

import { Hero } from "@/components/sections/Hero";

import { SectionSkeleton } from "@/components/ui/section-skeleton";

const About = dynamic(
  () => import("@/components/sections/About").then((m) => ({ default: m.About })),
  { loading: () => <SectionSkeleton className="mx-auto min-h-[240px] max-w-6xl" /> },
);

const EngineerThinking = dynamic(
  () =>
    import("@/components/sections/EngineerThinking").then((m) => ({
      default: m.EngineerThinking,
    })),
  { loading: () => <SectionSkeleton className="mx-auto min-h-[320px] max-w-3xl" /> },
);

const Skills = dynamic(
  () => import("@/components/sections/Skills").then((m) => ({ default: m.Skills })),
  { loading: () => <SectionSkeleton className="mx-auto min-h-[420px] max-w-6xl" /> },
);

const Projects = dynamic(
  () => import("@/components/sections/Projects").then((m) => ({ default: m.Projects })),
  { loading: () => <SectionSkeleton className="mx-auto min-h-[480px] max-w-6xl" /> },
);

const Experience = dynamic(
  () => import("@/components/sections/Experience").then((m) => ({ default: m.Experience })),
  { loading: () => <SectionSkeleton className="mx-auto min-h-[360px] max-w-6xl" /> },
);

const Contact = dynamic(
  () => import("@/components/sections/Contact").then((m) => ({ default: m.Contact })),
  { loading: () => <SectionSkeleton className="mx-auto min-h-[380px] max-w-6xl" /> },
);

export function HomeContent() {
  return (
    <>
      <Hero />
      <About />
      <EngineerThinking />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
