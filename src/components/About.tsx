const About = () => {
  return (
    <section className="py-20 px-4 relative" id="about">
      {/* Binary background */}
      <div className="absolute inset-0 binary-bg opacity-20" />
      <div className="absolute inset-0 tech-grid opacity-20" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative group animate-slide-up">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
            <div className="relative h-96 rounded-2xl overflow-hidden glass tech-border scan-line">
              <div className="absolute top-4 left-4 font-mono text-xs text-primary opacity-50 z-10">
                // profile.jpg
              </div>
              <div className="absolute top-4 right-4 font-mono text-xs text-accent opacity-50 z-10">
                [img]
              </div>
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative">
                <img
                    src="/images/about-me-img.jpg"
                    alt="About me"
                    className="w-full h-full object-cover relative z-10"
                  />
                <div className="absolute inset-0 circuit-pattern opacity-20" />
              </div>
              <div className="absolute bottom-4 left-4 font-mono text-xs text-muted-foreground opacity-50">
                1920x1080px
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="terminal-effect inline-block mb-2">
              <span className="text-primary">$</span> cat about.md
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-gradient">ABOUT</span>
            </h2>
            <div className="code-snippet text-xs mb-4">
              <span className="text-primary">const</span> passion = <span className="text-green-500">"Web Development"</span>;
            </div>
            <p className="text-muted-foreground leading-relaxed">
              I'm a passionate web developer and UI/UX designer with a keen eye for creating 
              intuitive and visually appealing digital experiences. With expertise in modern 
              web technologies and design principles, I bring ideas to life through clean code 
              and thoughtful design.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My journey in web development has been driven by curiosity and a commitment to 
              continuous learning. I specialize in building responsive, accessible, and 
              performant web applications that users love.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="glass p-4 rounded-lg text-center tech-border data-stream">
                <div className="text-2xl font-bold text-primary font-mono">1+</div>
                <div className="text-xs text-muted-foreground">Years</div>
              </div>
              <div className="glass p-4 rounded-lg text-center tech-border data-stream">
                <div className="text-2xl font-bold text-primary font-mono">5+</div>
                <div className="text-xs text-muted-foreground">Projects</div>
              </div>
              <div className="glass p-4 rounded-lg text-center tech-border data-stream">
                <div className="text-2xl font-bold text-primary font-mono">3+</div>
                <div className="text-xs text-muted-foreground">Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
