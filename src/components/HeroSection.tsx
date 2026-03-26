import heroImage from "@/assets/hero-nature.jpg";
import { Button } from "@/components/ui/button";
import { Heart, Vote, Leaf } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Lush forest landscape with wildlife by a crystal clear river"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="font-body text-primary-foreground/80 tracking-[0.3em] uppercase text-sm mb-6 animate-fade-in">
            Protecting Our Planet Together
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 animate-fade-in-up leading-tight">
            Guardians of
            <span className="block italic font-normal text-secondary">Earthi</span>
          </h1>
          <p className="font-body text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Every living being deserves a safe home. Join our mission to protect wildlife,
            preserve habitats, and build a sustainable future for all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Button size="lg" className="bg-gradient-earth text-primary-foreground hover:opacity-90 text-lg px-8 py-6 font-body">
              <Heart className="mr-2 h-5 w-5" /> Donate Now
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 font-body">
              <Vote className="mr-2 h-5 w-5" /> Vote for Change
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 font-body">
              <Leaf className="mr-2 h-5 w-5" /> Join the Cause
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-foreground/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
