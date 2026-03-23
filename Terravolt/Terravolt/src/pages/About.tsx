import { Target, Globe, Leaf } from "lucide-react";

const About = () => (
  <div>
    <section className="bg-hero text-primary-foreground py-20">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About</h1>
        <p className="opacity-90 max-w-2xl mx-auto">Our mission and the vision behind Terravolt Intelligence</p>
      </div>
    </section>

    <section className="py-20">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-display font-bold mb-6 text-center">Our Mission</h2>
        <p className="text-muted-foreground text-center leading-relaxed text-lg mb-12">
          Develop scalable micro-energy harvesting systems that convert everyday human movement into renewable energy while reducing carbon emissions.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Target,
              title: "Innovation",
              desc: "Pioneering the use of piezoelectric technology at scale to create a new category of distributed renewable energy.",
            },
            {
              icon: Globe,
              title: "Sustainability",
              desc: "Every kilowatt-hour harvested from footsteps is one that doesn't come from fossil fuels — directly reducing carbon emissions.",
            },
            {
              icon: Leaf,
              title: "Climate Impact",
              desc: "When deployed across hundreds of institutions, micro-energy harvesting contributes measurably to national emission reduction targets.",
            },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default About;
