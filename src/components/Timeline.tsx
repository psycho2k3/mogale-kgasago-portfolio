import { GraduationCap, Briefcase, Download } from "lucide-react";

interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: "education" | "experience";
}

const timelineData: TimelineItem[] = [
  {
    year: "Apr 2025 - Nov 2025",
    title: "Full Stack Developer",
    subtitle: "LC Studio",
    description:
      "Worked on real-world tech projects as part of the LC Studio team. Leading & participating in development of enterprise web applications using React, Node.js, and cloud technologies.",
    type: "experience",
  },
  {
    year: "Apr 2024 – Present",
    title: "Bartender/Waiter",
    subtitle: "Havana Nights",
    description:
      "Started bartending in the hospitality industry, enhancing customer service skills.",
    type: "experience",
  },
  {
    year: "Oct 2024 – Apr 2025",
    title: "Full Stack Developer",
    subtitle: "Life Choices Academy",
    description:
      "Completed training in Front-End Development, Back-End Development, E-commerce, and Oracle APEX.",
    type: "education",
  },
  {
    year: "Sept 2023 – Sept 2024",
    title: "Assistant Technician",
    subtitle: "Frost International",
    description:
      "Worked at Frost International, assisting with technical installations and repairs.",
    type: "experience",
  },
  {
    year: "Apr 2021 – Aug 2023",
    title: "Electrical Engineering",
    subtitle: "False Bay TVET College",
    description: "Studied Electrical Engineering (TVET College).",
    type: "education",
  },
  {
    year: "2020 – Matriculated",
    title: "Matriculant",
    subtitle: "Maseala Progressive Secondary School",
    description: "Completed secondary education (Matric).",
    type: "education",
  },
];

const Timeline = () => {
  return (
    <section className="py-20 px-4 bg-card/20 relative" id="background">
      {/* Background effects */}
      <div className="absolute inset-0 tech-grid opacity-20" />
      <div className="absolute inset-0 binary-bg opacity-10" />

      <div className="container mx-auto max-w-4xl relative z-10">
        {/* Header */}
        <div className="code-snippet mb-4 text-center text-xs">
          <span className="text-primary">import</span> &#123; Timeline &#125;{" "}
          <span className="text-primary">from</span>{" "}
          <span className="text-green-500">"./career"</span>;
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="text-gradient">BACKGROUND</span>
        </h2>

        <p className="text-center text-muted-foreground mb-20 font-mono">
          My Education & Experience Journey
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary via-accent to-primary" />

          <div className="space-y-14">
            {timelineData.map((item, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                } animate-slide-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card */}
                <div className="w-5/12">
                  <div className="glass p-6 rounded-xl hover:glow transition-all duration-300 border-l-4 border-primary tech-border relative overflow-hidden">
                    <div className="absolute top-2 right-2 font-mono text-xs text-primary opacity-20">
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <div className="flex items-start gap-3">
                      {item.type === "education" ? (
                        <GraduationCap className="w-5 h-5 text-primary mt-1" />
                      ) : (
                        <Briefcase className="w-5 h-5 text-accent mt-1" />
                      )}

                      <div>
                        <div className="terminal-effect text-xs mb-2 inline-block">
                          {item.year}
                        </div>
                        <h3 className="text-lg font-bold mb-1 font-mono">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-2 font-mono">
                          {item.subtitle}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background z-10">
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                </div>

                {/* Spacer */}
                <div className="w-5/12" />
              </div>
            ))}
          </div>
        </div>

        {/* Download CV Button */}
        <div className="flex justify-center mt-24">
          <a
            href="/cv/Mogale-Kgasago-CV.docx"
            download
            className="glass flex items-center gap-3 px-8 py-4 rounded-lg font-mono text-sm border border-primary/40 hover:glow transition-all duration-300 hover:scale-105 tech-border data-stream"
          >
            <Download className="w-5 h-5" />
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
