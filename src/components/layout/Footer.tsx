export default function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-foreground font-display mb-6">Fusion Architech</h3>
            <p className="text-foreground/70 text-sm leading-relaxed max-w-xs">
              Innovative architectural solutions that blend creativity, functionality, and sustainability.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="/about" className="text-foreground/70 hover:text-foreground text-sm">About Us</a></li>
              <li><a href="/portfolio" className="text-foreground/70 hover:text-foreground text-sm">Our Portfolio</a></li>
              <li><a href="/reviews" className="text-foreground/70 hover:text-foreground text-sm">Testimonials</a></li>
              <li><a href="/contact" className="text-foreground/70 hover:text-foreground text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="/services#architectural" className="text-foreground/70 hover:text-foreground text-sm">Architectural Design</a></li>
              <li><a href="/services#urban" className="text-foreground/70 hover:text-foreground text-sm">Urban Planning</a></li>
              <li><a href="/services#interior" className="text-foreground/70 hover:text-foreground text-sm">Interior Architecture</a></li>
              <li><a href="/services#visualization" className="text-foreground/70 hover:text-foreground text-sm">3D Visualization</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="text-foreground/70 text-sm">London, UK</li>
              <li className="text-foreground/70 text-sm">New York, USA</li>
            </ul>
            <div className="mt-8">
              <a href="mailto:hello@fusionarchitec.com" className="inline-flex items-center text-sm font-semibold underline underline-offset-4">
                hello@fusionarchitec.com
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50">
            © {new Date().getFullYear()} Fusion Architech. All rights reserved.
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
