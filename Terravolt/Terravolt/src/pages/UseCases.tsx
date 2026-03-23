import { Building2, TrainFront, Plane, ShoppingBag, Ticket } from "lucide-react";

const cases = [
  {
    icon: Building2,
    title: "College Campuses",
    footfall: "15,000–30,000 daily",
    desc: "High-density walkways, library entrances, and cafeteria corridors make campuses ideal for piezoelectric harvesting. Energy can power campus lighting and charging stations.",
  },
  {
    icon: TrainFront,
    title: "Metro Stations",
    footfall: "50,000–200,000 daily",
    desc: "Platforms, escalator approaches, and ticketing halls experience constant foot traffic, generating substantial cumulative energy throughout the day.",
  },
  {
    icon: Plane,
    title: "Airports",
    footfall: "100,000+ daily",
    desc: "Terminal walkways, security queues, and boarding gates see heavy, sustained footfall — perfect for large-scale micro-energy harvesting deployment.",
  },
  {
    icon: ShoppingBag,
    title: "Shopping Malls",
    footfall: "20,000–80,000 daily",
    desc: "Main corridors, food courts, and entrance lobbies concentrate foot traffic predictably, enabling efficient mat placement and energy collection.",
  },
  {
    icon: Ticket,
    title: "Stadium Entrances",
    footfall: "30,000–80,000 per event",
    desc: "Event-driven surges of tens of thousands of fans create short but intense energy generation windows at entry and exit points.",
  },
];

const UseCases = () => (
  <div>
    <section className="bg-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Use Cases</h1>
        <p className="opacity-90 max-w-2xl mx-auto">Real-world scenarios where piezoelectric energy harvesting delivers maximum impact</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto max-w-5xl">
        <p className="text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
          High-footfall environments are ideal for micro-energy harvesting because the volume of footsteps compounds small per-step energy into meaningful cumulative output. Locations with predictable, dense traffic patterns yield the best returns.
        </p>

        <div className="space-y-6">
          {cases.map((c) => (
            <div key={c.title} className="bg-card border border-border rounded-lg p-6 shadow-card flex flex-col md:flex-row items-start gap-5">
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <c.icon className="h-7 w-7 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                  <h3 className="font-display font-semibold text-lg">{c.title}</h3>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">{c.footfall}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default UseCases;
