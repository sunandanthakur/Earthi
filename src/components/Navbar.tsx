import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Leaf, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/20 backdrop-blur-md border-b border-primary-foreground/10">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-secondary" />
          <span className="font-display text-xl font-bold text-primary-foreground">Earthi</span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-body text-sm text-primary-foreground/80">
          <a href="#" className="hover:text-secondary transition-colors">Mission</a>
          <a href="#" className="hover:text-secondary transition-colors">Causes</a>
          <a href="#" className="hover:text-secondary transition-colors">Get Involved</a>
          <a href="#" className="hover:text-secondary transition-colors">Blog</a>
          <Button size="sm" className="bg-gradient-earth text-primary-foreground hover:opacity-90 font-body">
            Donate
          </Button>
        </div>

        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-foreground/90 backdrop-blur-lg border-t border-primary-foreground/10 px-6 py-6 space-y-4 font-body">
          <a href="#" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Mission</a>
          <a href="#" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Causes</a>
          <a href="#" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Get Involved</a>
          <a href="#" className="block text-primary-foreground/80 hover:text-secondary transition-colors">Blog</a>
          <Button className="w-full bg-gradient-earth text-primary-foreground hover:opacity-90 font-body">
            Donate
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
