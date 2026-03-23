 import { Zap, Brain, Leaf, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Energy Generation",
    desc: "Convert everyday footsteps into usable electrical energy through advanced piezoelectric floor mats.",
  },
  {
    icon: Brain,
    title: "AI Optimization",
    desc: "Machine learning algorithms analyze footfall patterns to maximize energy output through optimal mat placement.",
  },
  {
    icon: Leaf,
    title: "Carbon Savings",
    desc: "Track and quantify carbon dioxide emissions avoided by replacing grid electricity with harvested energy.",
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    desc: "From a single building entrance to nationwide deployment — the system scales with every additional installation.",
  },
];

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-hero text-primary-foreground py-24 md:py-32">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
            ⚡Terravolt
          </h1>

          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90 leading-relaxed">
            Smart Energy Harvesting Mats-based system for High-Footfall Areas and Carbon Savings Tracking.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-display font-bold mb-6 text-center">
            Energy Harvesting from Footsteps
          </h2>

          <p className="text-muted-foreground text-center leading-relaxed mb-4">
            Every day, billions of footsteps go to waste. Terravolt 
            captures that kinetic energy using piezoelectric floor mats installed
            in high-traffic areas such as college entrances, metro stations and
            shopping malls.
          </p>

          <p className="text-muted-foreground text-center leading-relaxed">
            Piezoelectric materials generate electrical charge when mechanically
            stressed. By embedding these materials into floor tiles, every
            footstep produces a small but useful amount of electricity.
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">
            Platform Highlights
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => {
              const Icon = f.icon;

              return (
                <div
                  key={f.title}
                  className="bg-card rounded-lg p-6 shadow-card hover:shadow-elevated transition-shadow border border-border"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>

                  <h3 className="font-display font-semibold text-lg mb-2">
                    {f.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;