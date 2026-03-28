import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, HardHat, Paintbrush, Home, Store, Factory, Package, Check } from "lucide-react";
import { useEffect } from "react";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Services() {
  usePageTitle("Our Services - Architecture & Design Solutions");
  const mainServices = [
    {
      id: "designing",
      icon: Building2,
      title: "Designing",
      desc: "End-to-end design services encompassing architectural planning, blueprints, and creative solutions tailored to your project goals.",
      features: ["Conceptual Design", "Architectural Planning", "Blueprint Development", "Design Consultation"],
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "civil-work",
      icon: HardHat,
      title: "Civil Work",
      desc: "Comprehensive civil construction and engineering services ensuring structural integrity, safety, and durability for every project.",
      features: ["Foundation & Structural Work", "Site Development", "Civil Engineering", "Quality Construction"],
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "interior-designing",
      icon: Paintbrush,
      title: "Interior Designing",
      desc: "Creative interior design solutions that transform spaces into functional, aesthetically refined environments.",
      features: ["Space Planning", "Material & Finish Selection", "Furniture Design", "Lighting Design"],
      image: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "residential",
      icon: Home,
      title: "Residential",
      desc: "Custom residential design and construction — from cozy homes to luxury villas — built to match your lifestyle and aspirations.",
      features: ["Custom Home Design", "Renovation & Remodeling", "Space Optimization", "Smart Home Integration"],
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800"
    }
  ];

  useEffect(() => {
    // Handle hash navigation
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, []);

  const additionalServices = [
    {
      icon: Store,
      title: "Commercial",
      desc: "Innovative commercial spaces — offices, retail outlets, and hospitality venues — designed for productivity and brand identity."
    },
    {
      icon: Factory,
      title: "Industrial",
      desc: "Efficient and functional industrial facilities for manufacturing, logistics, and warehousing operations."
    },
    {
      icon: Package,
      title: "Material Supply",
      desc: "Premium quality construction materials sourced and supplied to match your project specifications and timelines."
    },
    {
      icon: Building2,
      title: "Joint Venture",
      desc: "Strategic partnership opportunities for collaborative development projects, land partnerships, and investment ventures."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="grow pt-20" tabIndex={-1}>
        {/* Hero Section */}
        <section className="relative py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Services</h2>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
                Comprehensive Architecture & Design Solutions
              </h1>
              <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed">
                From concept to completion, we offer a full range of architectural services tailored to bring your vision to life with precision and creativity.
              </p>
            </div>
          </div>
        </section>

        {/* Main Services Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-24">
              {mainServices.map((service, idx) => (
                <div key={idx} id={service.id} className={`flex flex-col gap-8 items-center scroll-mt-24 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                  <div className="w-full lg:w-1/2">
                    <div className="aspect-4/3 rounded-2xl overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 lg:px-12">
                    <service.icon className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-3xl sm:text-4xl font-semibold mb-6">{service.title}</h3>
                    <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                      {service.desc}
                    </p>
                    <div className="space-y-3 mb-8">
                      {service.features.map((feature, featureIdx) => (
                        <div key={featureIdx} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <span className="text-foreground/80">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-fit rounded-md">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Civil Work Pricing Section */}
        <section className="py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Civil Work Pricing</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold mb-4">Choose Your Package</h3>
              <p className="text-lg text-foreground/60">All prices are inclusive of GST. Select the plan that fits your project.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  tier: "Silver",
                  price: "2,200",
                  features: ["Basic structural work", "Standard materials", "Foundation & RCC", "Brick & plastering", "Basic finishing"]
                },
                {
                  tier: "Gold",
                  price: "2,500",
                  popular: true,
                  features: ["Enhanced structural work", "Quality materials", "Foundation & RCC", "Brick & plastering", "Premium flooring", "Electrical & plumbing"]
                },
                {
                  tier: "Platinum",
                  price: "2,800",
                  features: ["Superior structural work", "Premium materials", "Foundation & RCC", "Brick & plastering", "Luxury flooring", "Electrical & plumbing", "False ceiling"]
                },
                {
                  tier: "Premium",
                  price: "3,000",
                  features: ["Top-tier structural work", "Finest materials", "Foundation & RCC", "Brick & plastering", "Designer flooring", "Electrical & plumbing", "False ceiling", "Modular kitchen"]
                }
              ].map((plan) => (
                <div
                  key={plan.tier}
                  className={`relative flex flex-col rounded-2xl p-8 transition-shadow hover:shadow-xl ${plan.popular
                    ? "bg-primary text-primary-foreground shadow-2xl scale-105"
                    : "bg-background border border-border/60"
                    }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <div className="mb-6">
                    <h4 className={`text-xs font-bold tracking-widest uppercase mb-4 ${plan.popular ? "text-primary-foreground/70" : "text-foreground/50"
                      }`}>{plan.tier}</h4>
                    <div className="flex items-end gap-1">
                      <span className={`text-4xl font-bold ${plan.popular ? "text-primary-foreground" : "text-foreground"
                        }`}>₹{plan.price}</span>
                      <span className={`text-sm mb-1 ${plan.popular ? "text-primary-foreground/70" : "text-foreground/50"
                        }`}>/sq ft</span>
                    </div>
                    <p className={`text-xs mt-1 ${plan.popular ? "text-primary-foreground/60" : "text-foreground/40"
                      }`}>Incl. GST</p>
                  </div>
                  <ul className="space-y-3 grow mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className={`mt-0.5 shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${plan.popular ? "bg-primary-foreground/20" : "bg-primary/10"
                          }`}>
                          <Check className={`w-2.5 h-2.5 ${plan.popular ? "text-primary-foreground" : "text-primary"
                            }`} />
                        </span>
                        <span className={`text-sm ${plan.popular ? "text-primary-foreground/90" : "text-foreground/70"
                          }`}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={plan.popular ? "secondary" : "outline"}
                    className="w-full rounded-md"
                  >
                    Get a Quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Material Specifications Cards */}
            <div className="mt-20">
              <div className="text-center mb-12">
                <h3 className="text-3xl sm:text-4xl font-semibold mb-4">Material Specifications</h3>
                <p className="text-lg text-foreground/60 max-w-2xl mx-auto">Compare the quality of materials used across different packages</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    tier: "Silver",
                    materials: {
                      "Bricks": "Country",
                      "Cement": "OPC 33",
                      "Steel": "Fe 415",
                      "Paint": "Distemper",
                      "Tiles": "Ceramic",
                      "Wood": "Basic"
                    }
                  },
                  {
                    tier: "Gold",
                    popular: true,
                    materials: {
                      "Bricks": "Wire-cut",
                      "Cement": "OPC 43",
                      "Steel": "Fe 500",
                      "Paint": "Emulsion",
                      "Tiles": "Vitrified",
                      "Wood": "Engineered"
                    }
                  },
                  {
                    tier: "Platinum",
                    materials: {
                      "Bricks": "Fly ash / Blocks",
                      "Cement": "OPC 53 / PPC",
                      "Steel": "Fe 500D",
                      "Paint": "Premium Emulsion",
                      "Tiles": "Double Charge",
                      "Wood": "Teak + Veneer"
                    }
                  },
                  {
                    tier: "Premium",
                    materials: {
                      "Bricks": "AAC / Hollow",
                      "Cement": "RMC / Premium",
                      "Steel": "Fe 550D+",
                      "Paint": "Luxury Finish",
                      "Tiles": "Marble / Imported",
                      "Wood": "Burma Teak"
                    }
                  }
                ].map((plan, idx) => (
                  <div
                    key={idx}
                    className={`relative flex flex-col rounded-2xl p-6 transition-all hover:shadow-xl ${
                      plan.popular
                        ? "bg-primary/5 border-2 border-primary shadow-lg"
                        : "bg-background border border-border/60"
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold tracking-wider uppercase px-4 py-1 rounded-full shadow-md">
                        Most Popular
                      </span>
                    )}

                    <div className="mb-6 pb-4 border-b border-border/60">
                      <h4 className={`text-2xl font-bold ${plan.popular ? 'text-primary' : 'text-foreground'}`}>
                        {plan.tier}
                      </h4>
                    </div>

                    <div className="space-y-4 grow">
                      {Object.entries(plan.materials).map(([category, material], mIdx) => (
                        <div key={mIdx} className="space-y-1">
                          <div className="text-xs font-semibold text-foreground/50 uppercase tracking-wide">
                            {category}
                          </div>
                          <div className={`text-sm font-medium ${plan.popular ? 'text-foreground' : 'text-foreground/80'}`}>
                            {material}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Additional Services Grid */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Additional Services</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold">More Ways We Can Help</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {additionalServices.map((service, idx) => (
                <div key={idx} id={service.title.toLowerCase().replace(/ /g, '-')} className="bg-background rounded-2xl p-8 hover:shadow-lg transition-shadow scroll-mt-24">
                  <service.icon className="w-10 h-10 text-primary mb-4" />
                  <h4 className="text-xl font-semibold mb-3">{service.title}</h4>
                  <p className="text-foreground/70 leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Process</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold">How We Work</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Discovery", desc: "We meet to understand your vision, needs, and project requirements." },
                { step: "02", title: "Design", desc: "Our team creates innovative concepts and detailed plans for your approval." },
                { step: "03", title: "Development", desc: "We refine designs and prepare comprehensive documentation for construction." },
                { step: "04", title: "Delivery", desc: "We oversee implementation to ensure your vision becomes reality." }
              ].map((phase, idx) => (
                <div key={idx} className="relative">
                  <div className="text-6xl font-bold text-foreground/10 mb-4">{phase.step}</div>
                  <h4 className="text-2xl font-semibold mb-3">{phase.title}</h4>
                  <p className="text-foreground/70 leading-relaxed">{phase.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-foreground text-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-semibold mb-6">Let's Build Something Amazing</h2>
            <p className="text-lg text-background/80 mb-8 leading-relaxed">
              Ready to start your project? Contact us today to discuss how our services can bring your vision to life.
            </p>
            <Button size="lg" variant="secondary" className="rounded-md px-8">
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
