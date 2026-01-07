import { useState } from "react";
import { Button } from "./ui/button";
import { ExternalLink, X, Play } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  video?: string;
  poster?: string;
  repo: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with real-time inventory management, secure payment processing, and responsive design. NOTE: This project was frontend-only hosted, so some features are not demonstrated.",
    tags: ["React", "Node.js", "MongoDB"],
    video: "/videos/PulseFit-video.mp4",
    poster: "/images/PulseFit-image.png",
    repo: "https://github.com/psycho2k3/E-Commerce_Project_Pulsefit",
  },
  {
    title: "Tracking System Dashboard",
    description:
      "Data visualization dashboard with interactive charts, real-time updates, and comprehensive reporting features.",
    tags: ["React", "D3.js", "PostgreSQL"],
    video: "/videos/ILISO-Tracking-system-video.mp4",
    poster: "/images/ILISO.png",
    repo: "https://github.com/yourusername/analytics-dashboard",
  },
  {
    title: "Price Comparison App",
    description:
      "Modern price comparison app with real-time pricing, in-store specials and user engagement features like making a list and finding near by stores.",
    tags: ["React Native", "Firebase", "Redux"],
    video: "/videos/PulseFit-video.mp4",
    poster: "/images/PricePulse.png",
    repo: "https://github.com/yourusername/social-media-app",
  },
  {
    title: "Task Management Tool",
    description:
      "Collaborative project management application with kanban boards, team collaboration, and progress tracking.",
    tags: ["Vue.js", "Express", "MySQL"],
    video: "/videos/PulseFit-video.mp4",
    poster: "/images/Fleetpro.png",
    repo: "https://github.com/yourusername/task-manager",
  }, 
];

const Projects = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section className="py-20 px-4 bg-card/20 relative" id="projects">
      <div className="absolute inset-0 binary-bg opacity-20" />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="font-mono text-primary">&lt;/&gt;</div>
          <h2 className="text-4xl md:text-5xl font-bold text-center">
            <span className="text-gradient">PROJECTS</span>
          </h2>
          <div className="font-mono text-accent">&#123;&#125;</div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass rounded-2xl overflow-hidden hover:glow transition-all duration-300 group animate-slide-up tech-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Media */}
              <div
                className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden tech-grid cursor-pointer"
                onClick={() =>
                  project.video && setActiveVideo(project.video)
                }
              >
                <div className="absolute top-4 left-4 font-mono text-xs text-primary opacity-50 z-10">
                  project_{index + 1}.tsx
                </div>

                {project.video ? (
                  <>
                    <img
                      src={project.poster}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <Play className="w-16 h-16 text-white opacity-90 group-hover:scale-110 transition-transform" />
                    </div>
                  </>
                ) : (
                  <span className="text-8xl group-hover:scale-110 transition-transform relative z-10">
                    {project.image}
                  </span>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>

              {/* Info */}
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold font-mono">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-primary/20 text-primary border border-primary/30 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Repo Button */}
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full group tech-border">
                    VIEW REPOSITORY
                    <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* VIDEO MODAL */}
      {activeVideo && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-black rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-50 text-white hover:text-primary"
              onClick={() => setActiveVideo(null)}
            >
              <X className="w-6 h-6" />
            </button>

            <video
              controls
              autoPlay
              className="w-full h-full"
            >
              <source src={activeVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
