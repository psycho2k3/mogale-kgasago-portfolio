import { Code, Palette, Database, Zap, Users, Lightbulb } from "lucide-react";

const skills = [
  {
    icon: Code,
    title: "Web Development",
    description: "Building responsive and performant web applications with modern frameworks"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating intuitive and beautiful user interfaces with focus on user experience"
  },
  {
    icon: Database,
    title: "Database",
    description: "Designing and implementing efficient database structures and queries"
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing applications for speed and efficiency across all devices"
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively in teams using modern development workflows"
  },
  {
    icon: Lightbulb,
    title: "Problem Solving",
    description: "Analyzing complex problems and implementing elegant solutions"
  }
];

const Skills = () => {
  return (
    <section className="py-20 px-4 bg-background tech-grid relative" id="skills">
      <div className="absolute inset-0 circuit-pattern opacity-30" />
      
      <div className="container mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="text-gradient">SKILLS</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="glass p-8 rounded-2xl hover:glow transition-all duration-300 group animate-slide-up tech-border data-stream relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-2 right-2 font-mono text-xs text-primary opacity-30">
                0{index + 1}
              </div>
              <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative">
                <skill.icon className="h-8 w-8 text-white" />
                <div className="absolute inset-0 rounded-xl border-2 border-primary/50 animate-ping opacity-0 group-hover:opacity-100" />
              </div>
              <h3 className="text-xl font-semibold mb-3 font-mono">{skill.title}</h3>
              <p className="text-muted-foreground text-sm">{skill.description}</p>
              <div className="mt-4 h-1 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent"
                  style={{ width: `${85 + (index * 2)}%`, transition: 'width 1s ease-out' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
