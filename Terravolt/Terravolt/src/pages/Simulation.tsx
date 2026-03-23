import { useState, useMemo } from "react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Zap, Leaf, TreePine, TrendingUp } from "lucide-react";

const JOULES_PER_KWH = 3_600_000;
const CO2_PER_TREE = 21; // kg/year

interface Inputs {
  mats: number;
  footfall: number;
  energyPerStep: number;
  operationalDays: number;
  emissionFactor: number;
  growthRate: number;
}

const defaultInputs: Inputs = {
  mats: 50,
  footfall: 10000,
  energyPerStep: 3,
  operationalDays: 300,
  emissionFactor: 0.82,
  growthRate: 5,
};

const InputField = ({
  label, value, onChange, unit, step = 1, min = 0,
}: {
  label: string; value: number; onChange: (v: number) => void; unit?: string; step?: number; min?: number;
}) => (
  <div>
    <label className="block text-sm font-medium mb-1.5">{label}</label>
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        min={min}
        step={step}
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      {unit && <span className="text-xs text-muted-foreground whitespace-nowrap">{unit}</span>}
    </div>
  </div>
);

const MetricCard = ({
  icon: Icon, label, value, unit,
}: {
  icon: typeof Zap; label: string; value: string; unit: string;
}) => (
  <div className="bg-card border border-border rounded-lg p-5 shadow-card">
    <div className="flex items-center gap-3 mb-2">
      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
    <p className="text-2xl font-display font-bold">{value}</p>
    <p className="text-xs text-muted-foreground">{unit}</p>
  </div>
);

const COLORS = ["hsl(160,84%,28%)", "hsl(174,60%,40%)", "hsl(45,93%,55%)", "hsl(82,70%,50%)"];

const Simulation = () => {
  const [inputs, setInputs] = useState<Inputs>(defaultInputs);
  const set = (key: keyof Inputs) => (v: number) => setInputs((p) => ({ ...p, [key]: v }));

  const calc = useMemo(() => {
    const dailyJoules = inputs.mats * inputs.footfall * inputs.energyPerStep;
    const dailyKwh = dailyJoules / JOULES_PER_KWH;
    const annualKwh = dailyKwh * inputs.operationalDays;
    const co2Kg = annualKwh * inputs.emissionFactor;
    const co2Tons = co2Kg / 1000;
    const trees = Math.round(co2Kg / CO2_PER_TREE);

    // 5-year projection
    const years = Array.from({ length: 5 }, (_, i) => {
      const year = i + 1;
      const growth = Math.pow(1 + inputs.growthRate / 100, i);
      const base = annualKwh * growth;
      const optimized = base * 1.15;
      return {
        year: `Year ${year}`,
        base: Math.round(base * 100) / 100,
        optimized: Math.round(optimized * 100) / 100,
      };
    });

    return { dailyKwh, annualKwh, co2Kg, co2Tons, trees, years };
  }, [inputs]);

  const pieData = [
    { name: "Energy Generated (kWh)", value: Math.round(calc.annualKwh * 100) / 100 },
    { name: "CO₂ Saved (kg)", value: Math.round(calc.co2Kg * 100) / 100 },
  ];

  return (
    <div>
      <section className="bg-hero text-primary-foreground py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Simulation Dashboard</h1>
          <p className="opacity-90 max-w-2xl mx-auto">Configure parameters and explore energy generation projections</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto">
          {/* Input Controls */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-card mb-8">
            <h2 className="font-display font-semibold text-lg mb-4">Configuration</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <InputField label="Number of Mats" value={inputs.mats} onChange={set("mats")} />
              <InputField label="Avg Daily Footfall" value={inputs.footfall} onChange={set("footfall")} />
              <InputField label="Energy per Step" value={inputs.energyPerStep} onChange={set("energyPerStep")} unit="Joules" step={0.5} />
              <InputField label="Operational Days/Year" value={inputs.operationalDays} onChange={set("operationalDays")} />
              <InputField label="Grid Emission Factor" value={inputs.emissionFactor} onChange={set("emissionFactor")} unit="kg CO₂/kWh" step={0.01} />
              <InputField label="Annual Footfall Growth" value={inputs.growthRate} onChange={set("growthRate")} unit="%" step={0.5} />
            </div>
          </div>

          {/* Metrics */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            <MetricCard icon={Zap} label="Annual Energy" value={calc.annualKwh.toFixed(2)} unit="kWh" />
            <MetricCard icon={Leaf} label="CO₂ Reduced" value={calc.co2Kg.toFixed(2)} unit={`kg (${calc.co2Tons.toFixed(3)} tons)`} />
            <MetricCard icon={TreePine} label="Tree Equivalent" value={calc.trees.toLocaleString()} unit="trees/year" />
            <MetricCard icon={TrendingUp} label="Daily Output" value={calc.dailyKwh.toFixed(4)} unit="kWh/day" />
          </div>

          {/* Charts */}
          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            {/* Line Chart */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-card">
              <h3 className="font-display font-semibold mb-4">5-Year Energy Prediction</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={calc.years}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="base" name="Scenario A (Base)" stroke="hsl(174,60%,40%)" strokeWidth={2} />
                  <Line type="monotone" dataKey="optimized" name="Scenario B (AI +15%)" stroke="hsl(160,84%,28%)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-card">
              <h3 className="font-display font-semibold mb-4">Base vs AI-Optimized Output</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={calc.years}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(150,15%,88%)" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="base" name="Base" fill="hsl(174,60%,40%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="optimized" name="AI Optimized" fill="hsl(160,84%,28%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-card max-w-md mx-auto">
            <h3 className="font-display font-semibold mb-4 text-center">Energy vs Carbon Savings</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={100} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Simulation;
