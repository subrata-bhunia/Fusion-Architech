import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Architectural Design",
      desc: "Comprehensive architectural solutions from concept to execution for residential and commercial projects.",
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Urban Planning",
      desc: "Strategic planning and design for sustainable, vibrant urban spaces and developments.",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Interior Architecture",
      desc: "Creative interior design solutions that optimize space and enhance user experience.",
      img: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "3D Visualization",
      desc: "Advanced rendering and visualization services to bring your architectural vision to life.",
      img: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=800"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <a key={idx} href={`/services#${service.title.toLowerCase().replace(/ /g, '-').replace('3d', 'visualization')}`} className="group cursor-pointer block">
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
