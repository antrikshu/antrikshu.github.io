import { CustomCursor } from "@/components/cursor/CustomCursor";
import { CursorTrail } from "@/components/cursor/CursorTrail";
import { Background } from "@/components/layout/Background";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { Footer } from "@/components/layout/Footer";
import { Nav } from "@/components/layout/Nav";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Path } from "@/components/sections/Path";
import { Skills } from "@/components/sections/Skills";
import { Stats } from "@/components/sections/Stats";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <Background />
      <CustomCursor />
      <CursorTrail />
      <Nav />
      <main className="relative">
        <Hero />
        <Stats />
        <About />
        <Path />
        <Experience />
        <Skills />
        <Education />
        <Contact />
        <CtaBanner />
      </main>
      <Footer />
    </ThemeProvider>
  );
}
