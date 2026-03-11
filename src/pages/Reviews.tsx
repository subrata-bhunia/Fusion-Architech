import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Quote, Star, Play } from "lucide-react";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useState } from "react";

export default function Reviews() {
  usePageTitle("Client Reviews - Testimonials & Feedback");
  const [activeVideo, setActiveVideo] = useState(0);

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

  const videos = [
    {
      title: "Smart Home Renovation Ideas India",
      client: "Ogling Inches Design Architects, Pune",
      youtubeId: "LX7GW2UsY4k",
      thumb: "https://i.ytimg.com/vi/LX7GW2UsY4k/hqdefault.jpg",
      duration: "3:42",
    },
    {
      title: "9 Indian Interior Design Ideas 2025",
      client: "AND Academy",
      youtubeId: "K5zxFJJunqw",
      thumb: "https://i.ytimg.com/vi/K5zxFJJunqw/hqdefault.jpg",
      duration: "4:15",
    },
    {
      title: "Before & After Home Renovation Reveal",
      client: "Sarkars Interior Studio",
      youtubeId: "7CWEAKRuC2Y",
      thumb: "https://i.ytimg.com/vi/7CWEAKRuC2Y/hqdefault.jpg",
      duration: "2:58",
    },
    {
      title: "Beautiful 3BHK Flat Interior 2025",
      client: "Interior Jagat, Kolkata",
      youtubeId: "Tb0jNdJq9qE",
      thumb: "https://i.ytimg.com/vi/Tb0jNdJq9qE/hqdefault.jpg",
      duration: "5:20",
    },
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

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Featured Player */}
              <div className="lg:col-span-2 flex flex-col gap-4">
                <div className="aspect-video rounded-2xl overflow-hidden bg-black shadow-xl">
                  <iframe
                    key={videos[activeVideo].youtubeId}
                    src={`https://www.youtube.com/embed/${videos[activeVideo].youtubeId}?autoplay=1&rel=0`}
                    title={videos[activeVideo].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
                <div className="bg-background rounded-xl p-5">
                  <h4 className="text-xl font-semibold mb-1">{videos[activeVideo].title}</h4>
                  <p className="text-foreground/60 text-sm">{videos[activeVideo].client}</p>
                </div>
              </div>

              {/* Playlist */}
              <div className="flex flex-col gap-3">
                {videos.map((video, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveVideo(idx)}
                    className={`flex gap-4 rounded-xl overflow-hidden text-left transition-all border-2 ${activeVideo === idx
                      ? "border-primary bg-background shadow-md"
                      : "border-transparent bg-background hover:border-border"
                      }`}
                  >
                    <div className="relative shrink-0 w-28 h-20">
                      <img
                        src={video.thumb}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${activeVideo === idx ? "bg-primary" : "bg-white/80"
                          }`}>
                          <Play className={`w-3.5 h-3.5 ml-0.5 ${activeVideo === idx ? "text-primary-foreground" : "text-foreground"
                            }`} />
                        </div>
                      </div>
                      <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1 rounded">
                        {video.duration}
                      </span>
                    </div>
                    <div className="py-3 pr-3 flex flex-col justify-center min-w-0">
                      <p className="text-sm font-semibold leading-snug line-clamp-2">{video.title}</p>
                      <p className="text-xs text-foreground/50 mt-1 truncate">{video.client}</p>
                    </div>
                  </button>
                ))}
              </div>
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
