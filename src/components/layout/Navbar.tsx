import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Reviews", href: "/reviews" },
  ];

  const serviceItems = [
    {
      title: "Architectural Design",
      desc: "Comprehensive design solutions for all project types",
      href: "/services#architectural"
    },
    {
      title: "Urban Planning",
      desc: "Strategic planning for sustainable urban spaces",
      href: "/services#urban"
    },
    {
      title: "Interior Architecture",
      desc: "Creative interior design and space optimization",
      href: "/services#interior"
    },
    {
      title: "3D Visualization",
      desc: "Advanced rendering and visualization services",
      href: "/services#visualization"
    }
  ];

  return (
    <nav className="fixed w-full z-50 top-0 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold text-foreground font-display">Fusion Architech</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.hasDropdown ? (
                <div 
                  key={link.name}
                  className="relative group"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <Link href={link.href}>
                    <button className="text-foreground/80 hover:text-foreground transition-colors font-medium text-sm tracking-wide inline-flex items-center gap-1">
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </Link>
                  {isServicesOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[600px]">
                      <div className="bg-background border border-border/40 rounded-xl shadow-xl p-6">
                        <div className="grid grid-cols-2 gap-4">
                          {serviceItems.map((service) => (
                            <a
                              key={service.title}
                              href={service.href}
                              className="p-4 rounded-lg hover:bg-secondary transition-colors group/item"
                            >
                              <h4 className="font-semibold text-sm mb-1 group-hover/item:text-primary transition-colors">
                                {service.title}
                              </h4>
                              <p className="text-xs text-foreground/60 leading-relaxed">
                                {service.desc}
                              </p>
                            </a>
                          ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-border/40">
                          <Link href="/services">
                            <span className="text-sm font-medium hover:text-primary transition-colors inline-flex items-center gap-1">
                              View All Services →
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link key={link.name} href={link.href}>
                  <span className="text-foreground/80 hover:text-foreground transition-colors font-medium text-sm tracking-wide">
                    {link.name}
                  </span>
                </Link>
              )
            ))}
            <Link href="/contact">
              <Button variant="default" className="rounded-md font-medium px-6 py-5">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-border/40">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              link.hasDropdown ? (
                <div key={link.name}>
                  <button
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-foreground/80 hover:text-foreground"
                  >
                    {link.name}
                    <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isMobileServicesOpen && (
                    <div className="pl-4 space-y-1">
                      {serviceItems.map((service) => (
                        <a
                          key={service.title}
                          href={service.href}
                          onClick={() => {
                            setIsOpen(false);
                            setIsMobileServicesOpen(false);
                          }}
                          className="block px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary/50 rounded-md"
                        >
                          {service.title}
                        </a>
                      ))}
                      <Link href="/services">
                        <span
                          className="block px-3 py-2 text-sm text-foreground/70 hover:text-foreground font-medium"
                          onClick={() => {
                            setIsOpen(false);
                            setIsMobileServicesOpen(false);
                          }}
                        >
                          View All Services →
                        </span>
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                >
                  <span
                    className="block px-3 py-2 text-base font-medium text-foreground/80 hover:text-foreground hover:bg-secondary/50 rounded-md transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </span>
                </Link>
              )
            ))}
            <div className="px-3 py-2 pt-4">
              <Link href="/contact">
                <Button className="w-full rounded-md" onClick={() => setIsOpen(false)}>
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
