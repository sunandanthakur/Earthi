import causeWildlife from "@/assets/cause-wildlife.jpg";
import causeForest from "@/assets/cause-forest.jpg";
import causeOcean from "@/assets/cause-ocean.jpg";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const causes = [
  {
    image: causeWildlife,
    alt: "Baby sea turtle on beach at golden hour",
    title: "Sea Turtle Rescue Program",
    description: "Protecting nesting sites and rescuing injured sea turtles across coastal regions.",
    raised: 34500,
    goal: 50000,
  },
  {
    image: causeForest,
    alt: "Lush tropical rainforest canopy",
    title: "Rainforest Restoration",
    description: "Planting 1 million trees to restore critical rainforest habitats in South America.",
    raised: 78000,
    goal: 120000,
  },
  {
    image: causeOcean,
    alt: "Colorful coral reef with tropical fish",
    title: "Ocean Conservation",
    description: "Cleaning ocean pollution and protecting coral reef ecosystems worldwide.",
    raised: 52000,
    goal: 80000,
  },
];

const CausesSection = () => {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-secondary font-body font-semibold tracking-widest uppercase text-sm mb-4">
            Featured Causes
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Where Your Support <span className="italic text-gradient-earth">Makes Impact</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {causes.map((cause) => {
            const percentage = Math.round((cause.raised / cause.goal) * 100);
            return (
              <div
                key={cause.title}
                className="group rounded-2xl overflow-hidden bg-card shadow-md hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={cause.image}
                    alt={cause.alt}
                    loading="lazy"
                    width={640}
                    height={640}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {cause.title}
                  </h3>
                  <p className="text-muted-foreground font-body text-sm mb-4 leading-relaxed">
                    {cause.description}
                  </p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm font-body mb-2">
                      <span className="font-semibold text-primary">
                        ${cause.raised.toLocaleString()} raised
                      </span>
                      <span className="text-muted-foreground">
                        ${cause.goal.toLocaleString()} goal
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                  <Button className="w-full bg-gradient-earth text-primary-foreground hover:opacity-90 font-body">
                    Donate to This Cause
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CausesSection;
