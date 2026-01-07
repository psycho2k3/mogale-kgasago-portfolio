import { Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden tech-grid">
      {/* Background code effect */}
      <div className="absolute inset-0 opacity-10 text-muted-foreground text-xs font-mono leading-relaxed overflow-hidden pointer-events-none">
        <pre className="animate-slide-up">
{`const developer = {
  name: "Your Name",
  role: "Full Stack Developer",
  skills: ["React", "Node.js", "TypeScript"],
  passion: "Creating amazing experiences"
};

function buildAmazingThings() {
  return developer.skills.map(skill => 
    createProject(skill)
  );
}`}
        </pre>
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 circuit-pattern opacity-30 pointer-events-none" />
      <div className="absolute inset-0 scan-line pointer-events-none" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

          {/* LEFT — TEXT */}
          <div className="flex-1 text-center lg:text-left animate-slide-up">
            <div className="code-snippet inline-block mb-4 text-xs">
              <span className="text-primary">const</span> role ={" "}
              <span className="text-green-500">"developer"</span>;
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4">
              <span className="text-foreground">WEB</span>{" "}
              <span className="text-gradient">DEVELOPER</span>
            </h1>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
              UI/UX <span className="text-gradient">DESIGNER</span>
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0">
              Creating beautiful, functional, and user-centered digital experiences
            </p>

            <div className="flex gap-5 justify-center lg:justify-start">
              <a
                href="https://github.com/psycho2k3"
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-3 rounded-lg hover:glow transition-all duration-300 hover:scale-110 tech-border"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/mogale-kgasago-0218b2367/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass p-3 rounded-lg hover:glow transition-all duration-300 hover:scale-110 tech-border"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              {/* Smooth scroll Mail button */}
              <a
                href="#contact"
                className="glass p-3 rounded-lg hover:glow transition-all duration-300 hover:scale-110 tech-border"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* RIGHT — PROFILE IMAGE */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 animate-float">
              {/* Image container */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/50 shadow-2xl tech-border">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src="/images/Portfolio-hero-image.png"
                    alt="Profile"
                    className="w-full h-full object-cover relative z-10"
                  />
                  <div className="absolute inset-0 circuit-pattern opacity-20" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
