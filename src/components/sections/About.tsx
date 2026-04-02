import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  const stats = [
    { number: "200+", label: "Projects Completed", desc: "We've delivered innovative architectural solutions across residential and commercial sectors." },
    { number: "8+", label: "Years of Excellence", desc: "Established in 2017, bringing together global architectural ideas and modern design thinking." },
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
              Fusion Architect established in the year 2017 was created with a vision to bring together global architectural ideas and modern design thinking. With professional exposure and experience gained from projects in China and Sri Lanka, the firm blends international design standards with local functionality and culture.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              At Fusion Architect, we believe architecture is not just about buildings — it is about creating spaces that inspire, function beautifully, and stand the test of time. Our design philosophy focuses on innovation, sustainability, and thoughtful planning, ensuring that every project reflects the client's vision while maintaining strong architectural identity.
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
