import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Map, Paintbrush, Box, Ruler, Users, Lightbulb, FileText } from "lucide-react";
import { useEffect } from "react";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Services() {
  usePageTitle("Our Services - Architecture & Design Solutions");
  const mainServices = [
    {
      id: "architectural",
      icon: Building2,
      title: "Architectural Design",
      desc: "Comprehensive architectural solutions from concept to execution for residential and commercial projects.",
      features: ["Conceptual Design", "Schematic Design", "Design Development", "Construction Documents"],
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "urban",
      icon: Map,
      title: "Urban Planning",
      desc: "Strategic planning and design for sustainable, vibrant urban spaces and developments.",
      features: ["Master Planning", "Site Analysis", "Zoning Studies", "Community Planning"],
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "interior",
      icon: Paintbrush,
      title: "Interior Architecture",
      desc: "Creative interior design solutions that optimize space and enhance user experience.",
      features: ["Space Planning", "Material Selection", "Furniture Design", "Lighting Design"],
      image: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "visualization",
      icon: Box,
      title: "3D Visualization",
      desc: "Advanced rendering and visualization services to bring your architectural vision to life.",
      features: ["3D Modeling", "Photorealistic Rendering", "Virtual Tours", "Animation"],
      image: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=800"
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
      icon: Ruler,
      title: "Project Management",
      desc: "End-to-end project oversight ensuring timely delivery and budget adherence."
    },
    {
      icon: Users,
      title: "Consultation Services",
      desc: "Expert advice and guidance for your architectural needs and challenges."
    },
    {
      icon: Lightbulb,
      title: "Sustainable Design",
      desc: "Eco-friendly solutions that minimize environmental impact and maximize efficiency."
    },
    {
      icon: FileText,
      title: "Feasibility Studies",
      desc: "Comprehensive analysis to determine project viability and potential challenges."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-grow pt-20" tabIndex={-1}>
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

        {/* Additional Services Grid */}
        <section className="py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Additional Services</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold">More Ways We Can Help</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {additionalServices.map((service, idx) => (
                <div key={idx} className="bg-background rounded-2xl p-8 hover:shadow-lg transition-shadow">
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
