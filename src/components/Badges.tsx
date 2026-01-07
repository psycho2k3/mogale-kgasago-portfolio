const badges = [
  { name: "WordPress", color: "from-red-500 to-orange-500", icon: "/images/Wordpress-Badge.png" },
  { name: "UI/UX Design", color: "from-blue-500 to-cyan-500", icon: "/images/UIUX-Design-Badge.png" },
  { name: "Scrum", color: "from-green-500 to-emerald-500", icon: "/images/Scrum-Badge.png" },
  { name: "Real-Time Systems", color: "from-purple-500 to-pink-500", icon: "/images/Real-Time-Systems-Badge.png" },
  { name: "Cybersecurity", color: "from-indigo-500 to-purple-500", icon: "/images/Cisco-CyberSecurity-Badge.png" },
  { name: "Data Sciences", color: "from-gray-500 to-slate-600", icon: "/images/Cisco-Data-Science-Badge.png" }
];

const Badges = () => {
  return (
    <section className="py-20 px-4 bg-card/20 relative" id="badges">
      {/* Background circuit pattern */}
      <div className="absolute inset-0 circuit-pattern opacity-20" />

      <div className="container mx-auto relative z-10">
        {/* Terminal header */}
        <div className="terminal-effect inline-block mb-4 mx-auto block text-center">
          <span className="text-primary">$</span> show --achievements
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="text-gradient">BADGES</span>
        </h2>

        {/* Badges grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="group relative">
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${badge.color} rounded-full blur-xl opacity-50 transition-opacity`}
                />

                {/* Badge container */}
                <div className="relative glass p-12 rounded-full aspect-square flex flex-col items-center justify-center hover:glow transition-all duration-300 group-hover:scale-105 tech-border scan-line overflow-hidden">
                  {/* Index number */}
                  <div className="absolute top-2 right-2 font-mono text-xs text-primary opacity-20">
                    #{index + 1}
                  </div>

                  {/* Optional tech-grid overlay */}
                  <div className="absolute inset-0 tech-grid opacity-0 group-hover:opacity-20 transition-opacity" />

                  {/* Badge image */}
                  <img
                    src={badge.icon}
                    alt={badge.name}
                    className="w-24 h-24 mb-2 relative z-10 object-contain"
                  />

                  {/* Badge name */}
                  <span className="text-xs font-semibold text-center font-mono relative z-10">
                    {badge.name}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Badges;
