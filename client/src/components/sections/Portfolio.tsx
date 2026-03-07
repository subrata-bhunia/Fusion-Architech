import { ArrowRight } from "lucide-react";
import ogImage from "@assets/ogImage.jpg";

export default function Portfolio() {
  const projects = [
    {
      title: "Vamsee & Lavanya Residence",
      type: "Residential • Luxury Residence",
      desc: "This project showcases a complete interior design and execution for a luxurious 4BHK villa, spanning 3200 square feet. Designed around a contemporary theme.",
      img: ogImage
    },
    {
      title: "Krishna Reddy Residence",
      type: "Residential • Apartment",
      desc: "A complete interior design and execution for a luxurious 3 BHK apartment, spanning 2700 square feet located in Hyderabad. Designed around a contemporary theme.",
      img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200"
    },
    {
      title: "Shoeb Residence",
      type: "Residential • Apartment",
      desc: "Comprehensive interior design and execution for a luxurious 3BHK apartment spanning 3400 square feet. Designed around a blend of contemporary and Islamic styles.",
      img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Portfolio</h2>
            <h3 className="text-4xl sm:text-5xl font-semibold">Featured Projects</h3>
          </div>
          <a href="#" className="inline-flex items-center text-foreground font-medium hover:text-foreground/70 transition-colors border-b border-foreground pb-1">
            All Projects <ArrowRight className="ml-2 w-4 h-4" />
          </a>
        </div>

        <div className="space-y-16">
          {projects.map((project, idx) => (
            <div key={idx} className={`flex flex-col gap-8 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
              <div className="w-full lg:w-3/5">
                <div className="aspect-[4/3] sm:aspect-[16/9] rounded-2xl overflow-hidden">
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="w-full lg:w-2/5 flex flex-col justify-center px-4 lg:px-12">
                <p className="text-sm font-medium text-foreground/60 mb-4 tracking-wide uppercase">{project.type}</p>
                <h4 className="text-3xl sm:text-4xl font-semibold mb-6">{project.title}</h4>
                <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                  {project.desc}
                </p>
                <a href="#" className="inline-flex items-center justify-center px-6 py-3 border border-border rounded-md hover:bg-secondary transition-colors w-fit font-medium">
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
