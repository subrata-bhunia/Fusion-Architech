import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Quote, Star } from "lucide-react";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Reviews() {
  usePageTitle("Client Reviews - Testimonials & Feedback");
  const testimonials = [
    {
      name: "James Mitchell",
      role: "Project Director",
      company: "Urban Development Corp",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
      rating: 5,
      text: "Fusion Architech's innovative approach transformed our vision into a world-class facility. Their attention to detail and design excellence was unmatched. From initial concept to final delivery, they exceeded every expectation. Highly recommended for any serious architectural project.",
      project: "Tech Campus Headquarters"
    },
    {
      name: "Sarah Chen",
      role: "Real Estate Developer",
      company: "Metropolitan Properties",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
      rating: 5,
      text: "Working with Fusion Architech was a game-changer. They delivered a stunning mixed-use development on time and within budget. Their team is professional, collaborative, and truly understands the balance between aesthetics and functionality.",
      project: "Urban Plaza Development"
    },
    {
      name: "Michael Rodriguez",
      role: "Corporate Client",
      company: "Innovation Tech Inc",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
      rating: 5,
      text: "The architectural design for our new campus exceeded all expectations. Fusion Architech created a space that truly reflects our company's values and fosters innovation. Their sustainable design approach aligned perfectly with our environmental goals.",
      project: "Corporate Innovation Center"
    },
    {
      name: "Emily Thompson",
      role: "Homeowner",
      company: "Private Residence",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
      rating: 5,
      text: "Our dream home became a reality thanks to Fusion Architech. They listened to our needs and created a design that perfectly balanced our lifestyle with modern aesthetics. The entire process was smooth and enjoyable.",
      project: "Luxury Residential Villa"
    },
    {
      name: "David Park",
      role: "Managing Partner",
      company: "Skyline Ventures",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
      rating: 5,
      text: "Exceptional architectural services from start to finish. Their team's expertise in commercial development is evident in every aspect of the final product. They transformed our vision into an award-winning building.",
      project: "Commercial Tower"
    },
    {
      name: "Lisa Anderson",
      role: "City Planning Director",
      company: "Metropolitan Council",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400",
      rating: 5,
      text: "Fusion Architech's urban planning expertise helped revitalize our downtown area. Their comprehensive approach to community needs and sustainable development set a new standard for urban design in our city.",
      project: "Downtown Revitalization"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "98%", label: "Satisfaction Rate" },
    { number: "200+", label: "5-Star Reviews" }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-grow pt-20" tabIndex={-1}>
        {/* Hero Section */}
        <section className="relative py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Client Reviews</h2>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
                What Our Clients Say
              </h1>
              <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed">
                Don't just take our word for it. Hear from the clients we've had the privilege to work with and the projects we've brought to life together.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-background border-b border-border/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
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

        {/* Testimonials Grid */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, idx) => (
                <div key={idx} className="bg-secondary/50 rounded-2xl p-8 flex flex-col relative hover:shadow-lg transition-shadow">
                  <Quote className="text-foreground/20 w-12 h-12 absolute top-6 right-6" />
                  
                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-lg leading-relaxed text-foreground/80 mb-8 grow">
                    "{testimonial.text}"
                  </p>

                  {/* Project Tag */}
                  <div className="mb-6">
                    <span className="inline-block px-3 py-1 bg-background text-xs font-medium rounded-full">
                      Project: {testimonial.project}
                    </span>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center gap-4 pt-6 border-t border-border/40">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                      <p className="text-foreground/60 text-sm">{testimonial.role}</p>
                      <p className="text-foreground/50 text-xs">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials Section */}
        <section className="py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Video Testimonials</h2>
              <h3 className="text-4xl sm:text-5xl font-semibold">Hear From Our Clients</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((_, idx) => (
                <div key={idx} className="aspect-video rounded-2xl overflow-hidden bg-muted relative group cursor-pointer">
                  <img 
                    src={`https://images.unsplash.com/photo-${idx === 0 ? '1600607687920' : '1600210492486'}-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200`}
                    alt="Video thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-foreground border-b-8 border-b-transparent ml-1"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-foreground text-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-semibold mb-6">Become Our Next Success Story</h2>
            <p className="text-lg text-background/80 mb-8 leading-relaxed">
              Join our growing list of satisfied clients. Let's discuss how we can bring your architectural vision to life.
            </p>
            <Button size="lg" variant="secondary" className="rounded-md px-8">
              Start Your Project
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
