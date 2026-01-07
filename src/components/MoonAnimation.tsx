const MoonAnimation = () => {
  return (
    <div className="absolute top-20 right-[10%] animate-float">
      <div className="relative w-24 h-24 md:w-32 md:h-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute inset-2 bg-gradient-to-br from-primary/80 to-accent/80 rounded-full shadow-2xl">
          <div className="absolute top-4 left-4 w-4 h-4 bg-primary/30 rounded-full" />
          <div className="absolute top-10 right-6 w-6 h-6 bg-primary/20 rounded-full" />
          <div className="absolute bottom-6 left-8 w-3 h-3 bg-primary/25 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default MoonAnimation;
