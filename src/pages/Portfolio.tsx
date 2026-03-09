import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, MapPin, Tag } from "lucide-react";
import { useState } from "react";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Portfolio() {
  usePageTitle("Portfolio - Featured Projects & Work");
  
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Residential", "Commercial", "Mixed-Use", "Urban Planning"];

  const projects = [
    {
      title: "Modern Residential Tower",
      category: "Residential",
      location: "New York, USA",
      year: "2025",
      desc: "A contemporary residential tower featuring innovative design and sustainable materials. 250+ luxury units with state-of-the-art amenities.",
      img: "/ogImage.jpg",
      tags: ["Luxury", "Sustainable", "High-Rise"]
    },
    {
      title: "Urban Plaza Development",
      category: "Mixed-Use",
      location: "London, UK",
      year: "2024",
      desc: "Large-scale urban development combining retail, office, and entertainment spaces. Award-winning design that revitalized the city center.",
      img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      tags: ["Award-Winning", "Urban", "Retail"]
    },
    {
      title: "Tech Campus Headquarters",
      category: "Commercial",
      location: "San Francisco, USA",
      year: "2024",
      desc: "Cutting-edge corporate campus with collaborative workspaces and sustainable design principles. LEED certified architecture.",
      img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200",
      tags: ["LEED", "Corporate", "Innovation"]
    },
    {
      title: "Waterfront Residences",
      category: "Residential",
      location: "Miami, USA",
      year: "2023",
      desc: "Luxury waterfront living with panoramic ocean views. Modern amenities and resort-style features throughout.",
      img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
      tags: ["Waterfront", "Luxury", "Resort-Style"]
    },
    {
      title: "Cultural Center",
      category: "Commercial",
      location: "Paris, France",
      year: "2023",
      desc: "Contemporary cultural hub featuring exhibition spaces, theaters, and community gathering areas.",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      tags: ["Cultural", "Community", "Public Space"]
    },
    {
      title: "Smart City District",
      category: "Urban Planning",
      location: "Dubai, UAE",
      year: "2025",
      desc: "Integrated smart city planning with sustainable infrastructure and cutting-edge technology throughout.",
      img: "https://images.unsplash.com/photo-1486718448742-163732cd1544?auto=format&fit=crop&q=80&w=1200",
      tags: ["Smart City", "Sustainable", "Technology"]
    }
  ];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-grow pt-20" tabIndex={-1}>
        {/* Hero Section */}
        <section className="relative py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Portfolio</h2>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
                Transforming Visions Into Reality
              </h1>
              <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed">
                Explore our diverse portfolio of architectural projects that showcase innovation, creativity, and excellence in design.
              </p>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 bg-background border-b border-border/40 sticky top-20 z-40 backdrop-blur-md bg-background/95">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-3 justify-center">
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={activeFilter === filter ? "default" : "outline"}
                  className="rounded-full"
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {filteredProjects.map((project, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="aspect-4/3 rounded-2xl overflow-hidden mb-6 relative">
                    <img 
                      src={project.img} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button variant="secondary" className="rounded-md">
                        View Project
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/60">
                      <span className="inline-flex items-center gap-1">
                        <Tag className="w-4 h-4" />
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {project.year}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold group-hover:text-foreground/70 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-foreground/70 leading-relaxed">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag, tagIdx) => (
                        <span key={tagIdx} className="px-3 py-1 bg-secondary text-xs font-medium rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "200+", label: "Projects Completed" },
                { number: "15+", label: "Years Experience" },
                { number: "50+", label: "Awards Won" },
                { number: "98%", label: "Client Satisfaction" }
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl sm:text-5xl font-semibold text-foreground mb-2">
                    {stat.number}
                  </div>
                  <div className="text-foreground/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-foreground text-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-semibold mb-6">Ready to Start Your Project?</h2>
            <p className="text-lg text-background/80 mb-8 leading-relaxed">
              Let's create something extraordinary together. Contact us to discuss your architectural vision.
            </p>
            <Button size="lg" variant="secondary" className="rounded-md px-8">
              Get In Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
