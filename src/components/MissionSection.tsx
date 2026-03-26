import { Globe, Shield, Users, TreePine } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Protect Wildlife",
    description: "Safeguarding endangered species and their natural habitats from threats of extinction.",
  },
  {
    icon: TreePine,
    title: "Restore Habitats",
    description: "Reforesting devastated areas and rehabilitating ecosystems to their natural balance.",
  },
  {
    icon: Users,
    title: "Empower Communities",
    description: "Educating and mobilizing communities to become stewards of their local environment.",
  },
  {
    icon: Globe,
    title: "Global Advocacy",
    description: "Driving policy change and raising awareness on an international scale.",
  },
];

const MissionSection = () => {
  return (
    <section className="py-24 bg-background text-foreground">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-secondary font-body font-semibold tracking-widest uppercase text-sm mb-4">
            Our Mission
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            A World Where Every
            <span className="text-gradient-earth italic"> Living Being </span>
            Thrives
          </h2>
          <p className="text-muted-foreground text-lg font-body leading-relaxed">
            We believe in a future where humanity lives in harmony with nature.
            Through conservation, education, and community action, we're building
            that future — one step at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group text-center p-8 rounded-2xl bg-card hover:shadow-xl transition-all duration-500 border border-transparent hover:border-primary/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-earth mb-6 group-hover:scale-110 transition-transform duration-300">
                <value.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
