import { Leaf, Mail, MapPin, Phone } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="h-7 w-7 text-secondary" />
              <span className="font-display text-xl font-bold">Earthi</span>
            </div>
            <p className="font-body text-primary-foreground/60 text-sm leading-relaxed">
              Dedicated to protecting our planet and every living being that calls it home.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 font-body text-sm text-primary-foreground/60">
              <li><a href="#" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Our Causes</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Get Involved</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 font-body text-sm text-primary-foreground/60">
              <li><a href="#" className="hover:text-secondary transition-colors">Education Hub</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Community Forum</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Voting Platform</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Partner With Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 font-body text-sm text-primary-foreground/60">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-secondary" />
                sunandansingh0001@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-secondary" />
                7508922005
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-secondary" />
                Global Headquarters
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/15 pt-8 text-center">
          <p className="font-body text-sm text-primary-foreground/40">
            © 2026 Earthi. All rights reserved. Together for a greener tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
