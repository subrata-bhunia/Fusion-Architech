import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Star, Handshake } from "lucide-react";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useEffect } from "react";

export default function About() {
  usePageTitle("About Us - Our Story & Team");

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, []);
  const stats = [
    { number: "200+", label: "Projects Completed", desc: "We've delivered innovative architectural solutions across residential and commercial sectors." },
    { number: "15+", label: "Years in Design", desc: "A track record of excellence and cutting-edge design innovation." },
    { number: "98%", label: "Client Satisfaction", desc: "Trusted by our clients for delivering beyond expectations." },
  ];

  const values = [
    {
      title: "Innovation",
      desc: "We embrace cutting-edge technology and creative approaches to push the boundaries of architectural design."
    },
    {
      title: "Sustainability",
      desc: "Environmental responsibility is at the core of every project, ensuring a better future for generations."
    },
    {
      title: "Excellence",
      desc: "Our commitment to quality and attention to detail sets us apart in every aspect of our work."
    },
    {
      title: "Collaboration",
      desc: "We work closely with clients and stakeholders to bring their vision to life with precision and care."
    }
  ];

  const team = [
    { name: "Gayathri", role: "Founder", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="grow pt-20" tabIndex={-1}>
        {/* Hero Section */}
        <section className="relative py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">About Us</h2>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
                  Where Architecture Meets Innovation
                </h1>
                <p className="text-lg text-foreground/70 leading-relaxed mb-6">
                  At Fusion Architech, we believe that great architecture is more than aesthetics—it's about creating spaces that inspire, function beautifully, and stand the test of time.
                </p>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  Our team of visionary architects and designers combines cutting-edge technology with timeless design principles to deliver exceptional results.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200"
                  alt="Modern Architecture"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-secondary rounded-3xl p-8 sm:p-12">
              <h3 className="text-2xl font-semibold mb-8 border-b border-border/40 pb-4">By the Numbers</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col">
                    <div className="text-5xl sm:text-6xl font-semibold text-foreground mb-4">
                      {stat.number}
                    </div>
                    <h4 className="text-xl font-medium mb-2">{stat.label}</h4>
                    <p className="text-foreground/70">{stat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Values</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold">What Drives Us</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, idx) => (
                <div key={idx} className="bg-background rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <CheckCircle className="w-12 h-12 text-primary mb-4" />
                  <h4 className="text-2xl font-semibold mb-4">{value.title}</h4>
                  <p className="text-foreground/70 leading-relaxed">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Team</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold">Meet the Experts</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="aspect-square rounded-2xl overflow-hidden mb-4 relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h4 className="text-xl font-semibold mb-1">{member.name}</h4>
                  <p className="text-foreground/60">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="why-choose-us" className="py-24 bg-secondary/50 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Why Choose Us</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold">The Fusion Architech Difference</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Star, title: "Proven Track Record", desc: "Over 200 completed projects across residential, commercial, and industrial sectors with a 98% client satisfaction rate." },
                { icon: CheckCircle, title: "End-to-End Service", desc: "From concept and design to civil construction and interior finishing — we manage every stage under one roof." },
                { icon: Handshake, title: "Transparent Pricing", desc: "Clear, itemised quotes with no hidden costs. Fixed-price packages for civil work ensure complete peace of mind." },
                { icon: Star, title: "Quality Materials", desc: "We source and supply premium-grade construction materials, ensuring every build meets the highest durability standards." },
                { icon: CheckCircle, title: "On-Time Delivery", desc: "Structured project timelines, regular progress updates, and a dedicated team ensure your project is delivered on schedule." },
                { icon: Handshake, title: "Client-First Approach", desc: "Your vision drives everything. We listen carefully, collaborate closely, and adapt until the result exceeds your expectations." }
              ].map((item, idx) => (
                <div key={idx} className="bg-background rounded-2xl p-8 hover:shadow-lg transition-shadow">
                  <item.icon className="w-10 h-10 text-primary mb-4" />
                  <h4 className="text-xl font-semibold mb-3">{item.title}</h4>
                  <p className="text-foreground/70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section id="partners" className="py-24 bg-background scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Our Partners</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold mb-4">Trusted Collaborators</h3>
              <p className="text-foreground/60 text-lg max-w-2xl mx-auto">We work with industry-leading brands and suppliers to ensure every project benefits from the best materials, systems, and expertise available.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {["Asian Paints", "Saint-Gobain", "Kajaria", "Jaquar", "Havells", "Ultratech"].map((partner) => (
                <div key={partner} className="flex items-center justify-center h-20 bg-secondary/50 rounded-xl px-4 hover:bg-secondary transition-colors">
                  <span className="text-sm font-semibold text-foreground/60 text-center">{partner}</span>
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
              Let's discuss how we can bring your architectural vision to life with innovative design and expert execution.
            </p>
            <Button size="lg" variant="secondary" className="rounded-md px-8">
              Schedule a Consultation
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
