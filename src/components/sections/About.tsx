import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  const stats = [
    { number: "200+", label: "Projects Completed", desc: "We've delivered innovative architectural solutions across residential and commercial sectors." },
    { number: "15+", label: "Years in Design", desc: "A track record of excellence and cutting-edge design innovation." },
    { number: "98%", label: "Client Satisfaction", desc: "Trusted by our clients for delivering beyond expectations." },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">About Us</h2>
            <h3 className="text-4xl sm:text-5xl font-semibold mb-6">Where Architecture Meets Innovation.</h3>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              At Fusion Architech, we believe that great architecture is more than aesthetics—it's about creating spaces that inspire, function beautifully, and stand the test of time. Our team of visionary architects and designers combines cutting-edge technology with timeless design principles.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              We specialize in creating innovative solutions that balance form and function, delivering projects that exceed expectations and transform how people live and work.
            </p>
            <Link href="/about">
              <Button variant="secondary" size="lg" className="rounded-md">
                Learn More About Us
              </Button>
            </Link>
          </div>

          <div className="bg-secondary rounded-3xl p-8 sm:p-12">
            <h3 className="text-2xl font-semibold mb-8 border-b border-border/40 pb-4">By the Numbers</h3>
            <div className="space-y-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start sm:items-center">
                  <div className="text-5xl sm:text-6xl font-semibold text-foreground min-w-30">
                    {stat.number}
                  </div>
                  <div>
                    <h4 className="text-xl font-medium mb-1">{stat.label}</h4>
                    <p className="text-foreground/70">{stat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
