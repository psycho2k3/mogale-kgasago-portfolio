import { useEffect, useRef } from "react";

const techStack = [
  { name: "HTML5", icon: "📄" },
  { name: "CSS3", icon: "🎨" },
  { name: "React", icon: "⚛️" },
  { name: "Vue.js", icon: "💚" },
  { name: "Node.js", icon: "🟢" },
  { name: "Python", icon: "🐍" },
  { name: "GitHub", icon: "🐙" },
  { name: "TypeScript", icon: "📘" },
  { name: "Figma", icon: "🎨" },
  { name: "WordPress", icon: "📝" },
  { name: "Cloud", icon: "☁️" },
];

// shuffle items (random order)
const shuffled = [...techStack].sort(() => Math.random() - 0.5);

const TechStack = () => {
  const sphereRef = useRef<HTMLDivElement>(null);
  const rotation = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });

  // drag rotation
  useEffect(() => {
    const sphere = sphereRef.current;
    if (!sphere) return;

    const onDown = (e: MouseEvent) => {
      dragging.current = true;
      last.current = { x: e.clientX, y: e.clientY };
    };

    const onMove = (e: MouseEvent) => {
      if (!dragging.current) return;

      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;

      rotation.current.y += dx * 0.4;
      rotation.current.x -= dy * 0.4;

      sphere.style.transform = `
        rotateX(${rotation.current.x}deg)
        rotateY(${rotation.current.y}deg)
      `;

      last.current = { x: e.clientX, y: e.clientY };
    };

    const onUp = () => (dragging.current = false);

    window.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <section
      className="py-24 px-4 bg-background relative overflow-hidden"
      id="tech"
    >
      <div className="absolute inset-0 binary-bg opacity-10" />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-center gap-4 mb-20">
          <div className="font-mono text-primary text-2xl">&lt;/&gt;</div>
          <h2 className="text-4xl md:text-5xl font-bold text-center">
            <span className="text-gradient">TECH STACK</span>
          </h2>
          <div className="font-mono text-accent text-2xl">&#123;&#125;</div>
        </div>

        {/* Sphere */}
        <div className="flex justify-center">
          <div className="sphere-wrapper">
            <div ref={sphereRef} className="tech-sphere">
              {shuffled.map((tech, index) => {
                const phi = Math.acos(1 - (2 * (index + 0.5)) / shuffled.length);
                const theta = Math.PI * (1 + Math.sqrt(5)) * index;

                return (
                  <div
                    key={index}
                    className="tech-orbit-item"
                    style={{
                      transform: `
                        rotateY(${(theta * 180) / Math.PI}deg)
                        rotateX(${(phi * 180) / Math.PI - 90}deg)
                        translateZ(220px)
                      `,
                    }}
                  >
                    <div className="tech-icon">
                      <span className="text-2xl">{tech.icon}</span>
                      <span className="text-[10px] font-mono text-center">
                        {tech.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
