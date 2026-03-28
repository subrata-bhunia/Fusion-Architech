import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Designing",
      desc: "End-to-end design services encompassing architectural planning, blueprints, and creative solutions.",
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Civil Work",
      desc: "Comprehensive civil construction and engineering ensuring structural integrity and durability.",
      img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Interior Designing",
      desc: "Creative interior design solutions that transform spaces into functional, refined environments.",
      img: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Residential",
      desc: "Custom residential design and construction built to match your lifestyle and aspirations.",
      img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Commercial",
      desc: "Innovative commercial spaces designed for productivity, functionality, and brand expression.",
      img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Industrial",
      desc: "Efficient industrial facilities for manufacturing, logistics, and warehousing operations.",
      img: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Material Supply",
      desc: "Premium quality construction materials sourced and supplied for all project requirements.",
      img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Joint Venture",
      desc: "Strategic partnerships for collaborative development projects and investment opportunities.",
      img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="services" className="py-24 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Services</h2>
            <h3 className="text-4xl sm:text-5xl font-semibold">Architecture & Design Services</h3>
          </div>
          <a href="/services" className="inline-flex items-center text-foreground font-medium hover:text-foreground/70 transition-colors border-b border-foreground pb-1">
            View All Services <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <a key={idx} href={`/services#${service.title.toLowerCase().replace(/ /g, '-')}`} className="group cursor-pointer block">
              <div className="aspect-square rounded-2xl overflow-hidden mb-6 relative">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <ArrowRight className="w-6 h-6 text-black" />
                  </div>
                </div>
              </div>
              <h4 className="text-xl font-semibold mb-2 group-hover:text-foreground/70 transition-colors">{service.title}</h4>
              <p className="text-foreground/70 line-clamp-2">{service.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
