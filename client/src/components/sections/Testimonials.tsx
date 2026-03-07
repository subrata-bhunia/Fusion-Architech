import { Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Raghavendra Reddy",
      role: "Home Owner",
      text: "I had a great experience working with Tint Tone and Shade, Hyderabad. They delivered the project well before the deadline and we received regular updates without any delays. The entire process was smooth and I would highly recommend them for anyone looking for Premium residential Interior Designers.",
    },
    {
      name: "Sravani",
      role: "Home Owner",
      text: "I had recently worked with TTS Hyderabad for our apartment. Devika was our lead designer and Eswar handled all the operations. The output was exactly what we visualised and we are absolutely satisfied with the work done by them. Undoubtedly they are one of the best interior design firms.",
    },
    {
      name: "Anusha",
      role: "Home Owner",
      text: "I would like to thank the entire team at Tint Tone and Shade for transforming our apartment into a luxurious haven. Special thanks to Devika, our designer who understood our design requirements and guided us through the process. They are undoubtedly one of the best!",
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-background/60 uppercase mb-3">Clients' Words</h2>
          <h3 className="text-4xl sm:text-5xl font-semibold">Reviews</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-background/10 rounded-2xl p-8 flex flex-col h-full relative">
              <Quote className="text-background/20 w-12 h-12 absolute top-6 right-6" />
              <div className="mb-8 flex-grow">
                <p className="text-lg leading-relaxed text-background/90 z-10 relative">"{review.text}"</p>
              </div>
              <div className="mt-auto">
                <div className="flex gap-1 text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <h4 className="font-semibold text-lg">{review.name}</h4>
                <p className="text-background/60 text-sm">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
