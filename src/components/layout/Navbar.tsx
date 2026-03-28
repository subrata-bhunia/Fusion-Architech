import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  const handleThemeToggle = (e: React.MouseEvent<HTMLButtonElement>, onClose?: () => void) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const newTheme = theme === "dark" ? "light" : "dark";

    onClose?.();

    if (!(document as Document & { startViewTransition?: (cb: () => void) => void }).startViewTransition) {
      setTheme(newTheme);
      return;
    }

    document.documentElement.style.setProperty("--theme-toggle-x", `${x}px`);
    document.documentElement.style.setProperty("--theme-toggle-y", `${y}px`);

    (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(() => {
      setTheme(newTheme);
    });
  };

  const navLinks = [
    { name: "About", href: "/about", hasDropdown: true },
    { name: "Services", href: "/services", hasDropdown: true },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Reviews", href: "/reviews" },
    { name: "Blog", href: "/blog" },
  ];

  const aboutItems = [
    {
      title: "Why Choose Us",
      desc: "What sets Fusion Architech apart from the rest",
      href: "/why-choose-us"
    }
  ];

  const serviceItems = [
    {
      title: "Designing",
      desc: "Architectural planning, blueprints, and creative design",
      href: "/services#designing"
    },
    {
      title: "Civil Work",
      desc: "Structural construction and civil engineering solutions",
      href: "/services#civil-work"
    },
    {
      title: "Interior Designing",
      desc: "Creative interiors optimizing space and aesthetics",
      href: "/services#interior-designing"
    },
    {
      title: "Residential",
      desc: "Custom homes and residential construction",
      href: "/services#residential"
    },
    {
      title: "Commercial",
      desc: "Office, retail, and hospitality spaces",
      href: "/services#commercial"
    },
    {
      title: "Industrial",
      desc: "Manufacturing, logistics, and warehouse facilities",
      href: "/services#industrial"
    },
    {
      title: "Material Supply",
      desc: "Premium construction materials for every project",
      href: "/services#material-supply"
    },
    {
      title: "Joint Venture",
      desc: "Strategic partnerships and investment opportunities",
      href: "/services#joint-venture"
    }
  ];

  return (
    <nav className="fixed w-full z-50 top-0 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-foreground font-brand">Fusion Architech</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              link.hasDropdown ? (
                link.name === "About" ? (
                  // About dropdown
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setIsAboutOpen(true)}
                    onMouseLeave={() => setIsAboutOpen(false)}
                  >
                    <Link href={link.href}>
                      <button className="text-foreground/80 hover:text-foreground transition-colors font-medium text-sm tracking-wide inline-flex items-center gap-1">
                        {link.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </Link>
                    {isAboutOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72">
                        <div className="bg-background border border-border/40 rounded-xl shadow-xl p-3">
                          {aboutItems.map((item) => (
                            <a
                              key={item.title}
                              href={item.href}
                              className="block p-4 rounded-lg hover:bg-secondary transition-colors group/item"
                            >
                              <h4 className="font-semibold text-sm mb-1 group-hover/item:text-primary transition-colors">
                                {item.title}
                              </h4>
                              <p className="text-xs text-foreground/60 leading-relaxed">
                                {item.desc}
                              </p>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  // Services dropdown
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
                          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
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
                )
              ) : (
                <Link key={link.name} href={link.href}>
                  <span className={`transition-colors font-medium text-sm tracking-wide ${location === link.href ? 'text-foreground' : 'text-foreground/80 hover:text-foreground'}`}>
                    {link.name}
                  </span>
                </Link>
              )
            ))}
            <button
              onClick={handleThemeToggle}
              className="p-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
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
                link.name === "About" ? (
                  // Mobile About dropdown
                  <div key={link.name}>
                    <button
                      onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)}
                      className="w-full flex items-center justify-between px-3 py-2 text-base font-medium text-foreground/80 hover:text-foreground"
                    >
                      {link.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${isMobileAboutOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isMobileAboutOpen && (
                      <div className="pl-4 space-y-1">
                        {aboutItems.map((item) => (
                          <a
                            key={item.title}
                            href={item.href}
                            onClick={() => { setIsOpen(false); setIsMobileAboutOpen(false); }}
                            className="block px-3 py-2 text-sm text-foreground/70 hover:text-foreground hover:bg-secondary/50 rounded-md"
                          >
                            {item.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  // Mobile Services dropdown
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
                )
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
            <div className="px-3 py-2 pt-4 flex flex-col gap-2">
              <button
                onClick={(e) => handleThemeToggle(e, () => setIsOpen(false))}
                className="flex items-center gap-2 px-3 py-2 text-base font-medium text-foreground/80 hover:text-foreground w-full rounded-md hover:bg-secondary/50 transition-colors"
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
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
