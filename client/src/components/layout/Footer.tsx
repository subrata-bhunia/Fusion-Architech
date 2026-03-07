import logo from "@assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <img src={logo} alt="Tint Tone & Shade" className="h-10 w-auto invert dark:invert-0 mb-6" />
            <p className="text-foreground/70 text-sm leading-relaxed max-w-xs">
              Crafting luxurious, tailor-made interiors that are 100% customised to suit your lifestyle and preferences.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">About Us</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">Our Portfolio</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">Reviews</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">Residential Design</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">Space Planning</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">Custom Furniture</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-foreground text-sm">Renovation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Locations</h4>
            <ul className="space-y-4">
              <li className="text-foreground/70 text-sm">Chennai</li>
              <li className="text-foreground/70 text-sm">Hyderabad</li>
            </ul>
            <div className="mt-8">
              <a href="#" className="inline-flex items-center text-sm font-semibold underline underline-offset-4">
                book@tinttoneandshade.com
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50">
            © {new Date().getFullYear()} Tint Tone and Shade. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-foreground/50 hover:text-foreground">Privacy Policy</a>
            <a href="#" className="text-sm text-foreground/50 hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
