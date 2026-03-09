import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Hero() {
  const [bgVideoLoaded, setBgVideoLoaded] = useState(false);
  const [cardVideoLoaded, setCardVideoLoaded] = useState(false);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Loading Spinner */}
        {!bgVideoLoaded && (
          <div className="absolute inset-0 bg-background flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
          </div>
        )}
        <video
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-opacity duration-500 ${bgVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoadedData={() => setBgVideoLoaded(true)}
        >
          <source src="https://cdn.coverr.co/videos/coverr-temp-ssrafd6ea816-f3fc-4cd5-aeec-8606a1e24e60rawvideo1video01d1ed1d1729b4893bb62d3cc89561112-mp4-5363/1080p.mp4" type="video/mp4" />
          <source src="https://cdn.coverr.co/videos/coverr-ground-floor-of-a-house-1843/1080p.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-background/85 backdrop-blur-[2px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-secondary text-secondary-foreground mb-6 animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Premium Architectural Design & Innovation
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6 animate-fade-in-up">
              Design Meets <br />
              <span className="text-foreground/70">Innovation. <br />Build Better Spaces.</span>
            </h1>
            <p className="text-lg sm:text-xl text-foreground/80 mb-8 max-w-lg leading-relaxed animate-fade-in-up">
              We specialize in creating cutting-edge architectural solutions that blend functionality with contemporary aesthetics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up">
              <Link href="/contact">
                <Button size="lg" className="rounded-md text-base h-14 px-8">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="rounded-md text-base h-14 px-8 bg-transparent border-foreground/20 hover:bg-foreground/5" onClick={() => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })}>
                View Our Work
              </Button>
            </div>
          </div>

          <div className="hidden lg:block relative animate-fade-in">
            <div className="aspect-4/5 rounded-2xl overflow-hidden shadow-2xl relative group">
              {/* Loading Spinner */}
              {!cardVideoLoaded && (
                <div className="absolute inset-0 bg-secondary flex items-center justify-center z-10">
                  <div className="w-10 h-10 border-4 border-foreground/20 border-t-foreground rounded-full animate-spin"></div>
                </div>
              )}
              <video
                autoPlay
                loop
                muted
                playsInline
                className={`w-full h-full object-cover transition-all duration-700 ${cardVideoLoaded ? 'opacity-100 group-hover:scale-105' : 'opacity-0'}`}
                onLoadedData={() => setCardVideoLoaded(true)}
              >
                <source src="https://cdn.coverr.co/videos/coverr-ground-floor-of-a-house-1843/1080p.mp4" type="video/mp4" />
              </video>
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
                "Exceptional design thinking and flawless execution. Transformed our vision into reality."
              </p>
              <p className="text-xs text-foreground/60 mt-3 font-semibold">- Client Testimonial</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
