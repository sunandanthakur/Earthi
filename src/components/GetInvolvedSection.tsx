import { Button } from "@/components/ui/button";
import { HandHelping, BookOpen, Megaphone, TreePine } from "lucide-react";

const actions = [
  {
    icon: HandHelping,
    title: "Volunteer",
    description: "Join local clean-ups, rescue missions, and educational outreach programs.",
  },
  {
    icon: Megaphone,
    title: "Advocate",
    description: "Use your voice to campaign for environmental policies and animal welfare.",
  },
  {
    icon: BookOpen,
    title: "Educate",
    description: "Access resources, attend webinars, and share knowledge in your community.",
  },
  {
    icon: TreePine,
    title: "Plant Trees",
    description: "Sponsor tree planting or join reforestation events near you.",
  },
];

const GetInvolvedSection = () => {
  return (
    <section className="py-24 bg-gradient-earth text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <p className="font-body font-semibold tracking-widest uppercase text-sm mb-4 text-primary-foreground/70">
            Take Action
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Get Involved Today
          </h2>
          <p className="text-primary-foreground/80 font-body text-lg max-w-2xl mx-auto">
            Every action counts. Whether you have time, skills, or resources to share,
            there's a way for you to make a difference.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {actions.map((action) => (
            <div
              key={action.title}
              className="p-6 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all duration-300 text-center"
            >
              <action.icon className="h-10 w-10 mx-auto mb-4 text-secondary" />
              <h3 className="font-display text-lg font-semibold mb-2">{action.title}</h3>
              <p className="font-body text-sm text-primary-foreground/75 leading-relaxed">
                {action.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-10 py-6 font-body font-semibold"
          >
            Join Our Community
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GetInvolvedSection;
