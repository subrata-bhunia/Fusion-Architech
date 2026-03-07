import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ogImage from "@assets/ogImage.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={ogImage} 
          alt="Luxury Interior Design" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/85 backdrop-blur-[2px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-secondary text-secondary-foreground mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              Premium Interior Designers in Chennai & Hyderabad
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
              Your Home. <br />
              <span className="text-foreground/70">Your Custom <br/>Interior Design.</span>
            </h1>
            <p className="text-lg sm:text-xl text-foreground/80 mb-8 max-w-lg leading-relaxed">
              We specialize in crafting luxurious, tailor-made interiors that are 100% customised to suit your lifestyle and preferences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-md text-base h-14 px-8">
                Book Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-md text-base h-14 px-8 bg-transparent border-foreground/20 hover:bg-foreground/5">
                Explore Projects
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:block relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl relative">
              <img 
                src={ogImage} 
                alt="Featured Interior Design Project" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border rounded-2xl border-white/20"></div>
            </div>
            
            {/* Floating review card */}
            <div className="absolute -bottom-8 -left-8 bg-background p-6 rounded-xl shadow-xl max-w-xs border border-border/50">
              <div className="flex gap-1 text-yellow-500 mb-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-medium italic text-foreground/80 leading-snug">
                "They delivered exactly what I wanted. Both the design and execution team were great."
              </p>
              <p className="text-xs text-foreground/60 mt-3 font-semibold">- Sam Vel</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
