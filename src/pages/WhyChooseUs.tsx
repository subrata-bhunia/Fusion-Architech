import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { Button } from "@/components/ui/button";
import { Star, CheckCircle, Handshake, Clock, Shield, Users } from "lucide-react";
import { Link } from "wouter";

const reasons = [
    {
        icon: Star,
        title: "Proven Track Record",
        desc: "Over 200 completed projects across residential, commercial, and industrial sectors with a 98% client satisfaction rate. Our portfolio speaks for itself.",
    },
    {
        icon: CheckCircle,
        title: "End-to-End Service",
        desc: "From concept and design to civil construction and interior finishing — we manage every stage under one roof, eliminating coordination headaches.",
    },
    {
        icon: Handshake,
        title: "Transparent Pricing",
        desc: "Clear, itemised quotes with no hidden costs. Fixed-price packages for civil work ensure complete peace of mind from day one.",
    },
    {
        icon: Shield,
        title: "Quality Materials",
        desc: "We source and supply premium-grade construction materials from trusted partners, ensuring every build meets the highest durability and finish standards.",
    },
    {
        icon: Clock,
        title: "On-Time Delivery",
        desc: "Structured project timelines, regular progress updates, and a dedicated site team ensure your project is delivered on schedule — every time.",
    },
    {
        icon: Users,
        title: "Client-First Approach",
        desc: "Your vision drives everything. We listen carefully, collaborate closely, and continue refining until the result genuinely exceeds your expectations.",
    },
];

const stats = [
    { number: "200+", label: "Projects Completed" },
    { number: "15+", label: "Years of Experience" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "50+", label: "Expert Team Members" },
];

export default function WhyChooseUs() {
    usePageTitle("Why Choose Us - Fusion Architech");

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main id="main-content" className="grow pt-20" tabIndex={-1}>
                {/* Hero */}
                <section className="py-24 bg-secondary/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl">
                            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">
                                Why Choose Us
                            </h2>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
                                The Fusion Architech Difference
                            </h1>
                            <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed">
                                With over 15 years of experience and 200+ completed projects, we bring expertise,
                                transparency, and genuine care to every build — from a single room to an entire
                                development.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Stats */}
                <section className="py-16 bg-background">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="bg-secondary/50 rounded-2xl p-8 text-center"
                                >
                                    <div className="text-5xl font-bold text-foreground mb-2">{stat.number}</div>
                                    <div className="text-foreground/60 font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Reasons Grid */}
                <section className="py-24 bg-secondary/30">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">
                                Our Advantages
                            </h2>
                            <h3 className="text-4xl sm:text-5xl font-semibold">
                                6 Reasons Clients Choose Us
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {reasons.map((reason, idx) => (
                                <div
                                    key={idx}
                                    className="bg-background rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300 group"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                                        <reason.icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <h4 className="text-xl font-semibold mb-3">{reason.title}</h4>
                                    <p className="text-foreground/70 leading-relaxed">{reason.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Process Teaser */}
                <section className="py-24 bg-background">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <div>
                                <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">
                                    Our Commitment
                                </h2>
                                <h3 className="text-4xl sm:text-5xl font-semibold mb-6">
                                    Quality You Can See. Trust You Can Feel.
                                </h3>
                                <p className="text-foreground/70 leading-relaxed mb-6">
                                    Every project is assigned a dedicated project manager who oversees quality at every
                                    stage — from foundation to final finish. We don't consider a project complete until
                                    you're genuinely delighted with the result.
                                </p>
                                <p className="text-foreground/70 leading-relaxed mb-10">
                                    Our fixed-price civil work packages mean there are no surprise bills mid-project.
                                    Everything is agreed upfront, in writing, before work begins.
                                </p>
                                <Link href="/contact">
                                    <Button size="lg" className="rounded-md px-8">
                                        Start Your Project
                                    </Button>
                                </Link>
                            </div>
                            <div className="rounded-2xl overflow-hidden aspect-4/3">
                                <img
                                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
                                    alt="Quality construction"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 bg-foreground text-background">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-4xl sm:text-5xl font-semibold mb-6">
                            Ready to Experience the Difference?
                        </h2>
                        <p className="text-lg text-background/80 mb-8 leading-relaxed">
                            Let's talk about your project. Our team is ready to listen and help you build
                            something exceptional.
                        </p>
                        <Link href="/contact">
                            <Button size="lg" variant="secondary" className="rounded-md px-8">
                                Get a Free Consultation
                            </Button>
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
