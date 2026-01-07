import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Timeline from "@/components/Timeline";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Badges from "@/components/Badges";
import Contact from "@/components/Contact";
import StarField from "@/components/StarField";

const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <StarField />
      <Navigation />
      <Hero />
      <About />
      <Timeline />
      <Skills />
      <Projects />
      <TechStack />
      <Badges />
      <Contact />
      
      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2026 Mogale Kgasago. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
