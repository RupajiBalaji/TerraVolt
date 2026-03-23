import { useMemo, useState } from "react";
import { Zap, Leaf, TreePine, Building } from "lucide-react";

const JOULES_PER_KWH = 3_600_000;
const CO2_PER_TREE = 21;

const Impact = () => {
  // Use same defaults as simulation for consistency
  const mats = 50;
  const footfall = 10000;
  const energyPerStep = 3;
  const operationalDays = 300;
  const emissionFactor = 0.82;
  const [institutions, setInstitutions] = useState(100);

  const calc = useMemo(() => {
    const dailyJ = mats * footfall * energyPerStep;
    const annualKwh = (dailyJ / JOULES_PER_KWH) * operationalDays;
    const co2Kg = annualKwh * emissionFactor;
    const co2Tons = co2Kg / 1000;
    const trees = Math.round(co2Kg / CO2_PER_TREE);

    const natKwh = annualKwh * institutions;
    const natCo2Kg = co2Kg * institutions;
    const natCo2Tons = natCo2Kg / 1000;
    const natTrees = Math.round(natCo2Kg / CO2_PER_TREE);

    return { annualKwh, co2Kg, co2Tons, trees, natKwh, natCo2Kg, natCo2Tons, natTrees };
  }, [institutions]);

  const Stat = ({ label, value, unit, icon: Icon }: { label: string; value: string; unit: string; icon: typeof Zap }) => (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card text-center">
      <Icon className="h-8 w-8 text-primary mx-auto mb-3" />
      <p className="text-3xl font-display font-bold mb-1">{value}</p>
      <p className="text-xs text-muted-foreground mb-1">{unit}</p>
      <p className="text-sm font-medium">{label}</p>
    </div>
  );

  return (
    <div>
      <section className="bg-hero text-primary-foreground py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Environmental Impact</h1>
          <p className="opacity-90 max-w-2xl mx-auto">Quantified sustainability metrics from Terravolt micro-energy harvesting</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto">
          <h2 className="text-2xl font-display font-bold mb-8 text-center">Single Installation Metrics</h2>
          <p className="text-sm text-muted-foreground text-center mb-8">Based on 50 mats, 10,000 daily footfall, 300 operational days</p>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-16">
            <Stat icon={Zap} label="Annual Energy" value={calc.annualKwh.toFixed(2)} unit="kWh" />
            <Stat icon={Leaf} label="CO₂ Avoided" value={calc.co2Kg.toFixed(2)} unit={`kg (${calc.co2Tons.toFixed(3)} tons)`} />
            <Stat icon={TreePine} label="Tree Equivalent" value={calc.trees.toLocaleString()} unit="trees/year" />
          </div>

          {/* Scalability */}
          <div className="bg-secondary/50 rounded-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-display font-bold mb-6 text-center">Scalability Projection</h2>
            <div className="flex items-center justify-center gap-4 mb-8">
              <label className="text-sm font-medium">Number of Institutions:</label>
              <input
                type="number"
                value={institutions}
                onChange={(e) => setInstitutions(Math.max(1, Number(e.target.value)))}
                className="w-28 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                min={1}
              />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <Stat icon={Building} label="Institutions" value={institutions.toLocaleString()} unit="deployments" />
              <Stat icon={Zap} label="National Energy" value={calc.natKwh.toFixed(1)} unit="kWh/year" />
              <Stat icon={Leaf} label="National CO₂ Saved" value={calc.natCo2Tons.toFixed(2)} unit="tons/year" />
              <Stat icon={TreePine} label="National Tree Eq." value={calc.natTrees.toLocaleString()} unit="trees/year" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
