import { Button } from "@/components/ui/button";

export default function About() {
  const stats = [
    { number: "500+", label: "Homes Transformed", desc: "We've brought dream homes to life for over 500 satisfied clients." },
    { number: "15+", label: "Years of Expertise", desc: "We bring a wealth of knowledge and skill to every project." },
    { number: "100%", label: "Client Satisfaction", desc: "Trusted and loved by our clients for seamless experiences and designs." },
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">About Us</h2>
            <h3 className="text-4xl sm:text-5xl font-semibold mb-6">Crafting spaces that reflect who you are.</h3>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              At Tint Tone and Shade, we understand that your home is more than just a space—it's a reflection of who you are and the life you want to live. Recognized as one of the best interior designers offering services in Chennai and Hyderabad, we specialize in crafting luxurious, tailor-made interiors that are 100% customised to suit your lifestyle and preferences.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Our approach ensures no space is wasted, blending beauty and practicality seamlessly. We are known for our expertise and reliable execution.
            </p>
            <Button variant="secondary" size="lg" className="rounded-md">
              Know More About Us
            </Button>
          </div>

          <div className="bg-secondary rounded-3xl p-8 sm:p-12">
            <h3 className="text-2xl font-semibold mb-8 border-b border-border/40 pb-4">By the numbers</h3>
            <div className="space-y-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row gap-4 sm:gap-8 items-start sm:items-center">
                  <div className="text-5xl sm:text-6xl font-semibold text-foreground min-w-[120px]">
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
