import { ArrowRight } from "lucide-react";

const steps = [
  { label: "Footstep", desc: "A person walks on the piezoelectric mat" },
  { label: "Mechanical Pressure", desc: "Weight creates mechanical stress on piezo crystals" },
  { label: "Electrical Charge", desc: "Crystal deformation generates voltage" },
  { label: "Energy Storage", desc: "Electricity is rectified and stored in batteries" },
];

const Technology = () => (
  <div>
    <section className="bg-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Technology</h1>
        <p className="opacity-90 max-w-2xl mx-auto">Understanding the science behind piezoelectric energy harvesting</p>
      </div>
    </section>

    {/* Piezoelectric */}
    <section className="py-20">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-display font-bold mb-6">Piezoelectric Energy Harvesting</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Piezoelectric materials — such as lead zirconate titanate (PZT) — produce an electric charge when subjected to mechanical stress. When a person steps on a piezoelectric floor mat, the pressure deforms the crystal lattice, causing a separation of positive and negative charges and generating a voltage.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          While a single footstep generates a small amount of energy (typically 1–8 Joules), the cumulative effect in high-footfall areas is significant. A busy metro station with 50,000 daily footfalls can generate meaningful amounts of electricity.
        </p>
      </div>
    </section>

    {/* Conversion Process */}
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto">
        <h2 className="text-3xl font-display font-bold mb-12 text-center">Energy Conversion Process</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center gap-4">
              <div className="bg-card border border-border rounded-lg p-6 shadow-card text-center min-w-[180px]">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-3 font-display font-bold">
                  {i + 1}
                </div>
                <h3 className="font-display font-semibold mb-1">{s.label}</h3>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="h-5 w-5 text-primary hidden md:block shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* AI */}
    <section className="py-20">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-display font-bold mb-6">AI Optimization</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Our AI engine continuously analyzes footfall density maps, temporal patterns, and environmental factors to recommend optimal mat placement. By repositioning mats to areas with highest traffic, energy output can be increased by up to 15%.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { title: "Pattern Analysis", desc: "ML models identify peak traffic zones and times" },
            { title: "Placement Optimization", desc: "Algorithms recommend optimal mat configurations" },
            { title: "Predictive Forecasting", desc: "5-year energy generation projections with growth modeling" },
          ].map((item) => (
            <div key={item.title} className="bg-card border border-border rounded-lg p-5 shadow-card">
              <h3 className="font-display font-semibold mb-2 text-primary">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Technology;
