import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const partners = [
    {
        name: "Asian Paints",
        abbr: "AP",
        category: "Paints & Coatings",
        desc: "India's leading paint manufacturer, providing premium interior and exterior coatings for all our projects.",
        logoUrl: "https://cdn.brandfetch.io/idpfyylgMY/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1681823295183",
        bg: "#E51837",
        fg: "#ffffff",
    },
    {
        name: "Saint-Gobain",
        abbr: "SG",
        category: "Glass & Building Materials",
        desc: "World-class glass, plasterboard, and insulation solutions that meet the highest performance standards.",
        logoUrl: "https://cdn.brandfetch.io/idF7E-qR6-/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1667873606889",
        bg: "#E85418",
        fg: "#ffffff",
    },
    {
        name: "Kajaria",
        abbr: "KJ",
        category: "Tiles & Surfaces",
        desc: "India's No.1 tile brand, supplying vitrified tiles, wall tiles, and sanitaryware for residential and commercial projects.",
        logoUrl: "https://cdn.brandfetch.io/id84jb-Wzd/theme/light/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1768309021180",
        bg: "#003E8A",
        fg: "#15508B",
    },
    {
        name: "Jaquar",
        abbr: "JQ",
        category: "Bathware & Plumbing",
        desc: "Premium bathroom fittings, sanitaryware, and plumbing solutions that combine design with durability.",
        logoUrl: "https://www.jaquar.com/Themes/Jaquar2025/Content/images/logo.svg",
        bg: "#1D3461",
        fg: "#C9A84C",
    },
    {
        name: "Havells",
        abbr: "HV",
        category: "Electrical Systems",
        desc: "Trusted electrical cables, switches, MCBs, and lighting systems used across all our builds.",
        logoUrl: "https://cdn.brandfetch.io/idBQszssHV/theme/dark/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1772223501742",
        bg: "#E52626",
        fg: "#ffffff",
    },
    {
        name: "Ultratech",
        abbr: "UC",
        category: "Cement & Concrete",
        desc: "India's largest cement company, supplying the structural backbone of our civil construction projects.",
        logoUrl: "https://cdn.brandfetch.io/idGYgyL-86/theme/light/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1772487708368",
        bg: "#F97316",
        fg: "#ffffff",
    },
];

const benefits = [
    {
        title: "Verified Quality",
        desc: "Every partner on our list has been vetted for product quality, consistency, and after-sales support.",
    },
    {
        title: "Better Pricing",
        desc: "Our long-term relationships with suppliers allow us to pass on competitive pricing to our clients.",
    },
    {
        title: "Reliable Supply",
        desc: "Established supply chains mean no project delays caused by material shortages or sourcing issues.",
    },
    {
        title: "Warranty Coverage",
        desc: "Materials sourced through our partners come with manufacturer warranties for complete peace of mind.",
    },
];

export default function Partners() {
    usePageTitle("Our Partners - Fusion Architech");

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main id="main-content" className="grow pt-20" tabIndex={-1}>
                {/* Hero */}
                <section className="py-24 bg-secondary/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="max-w-3xl">
                            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">
                                Our Partners
                            </h2>
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
                                Trusted Collaborators
                            </h1>
                            <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed">
                                We partner with industry-leading brands and suppliers to ensure every project
                                benefits from the best materials, systems, and expertise available in the market.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Logo Strip */}
                <section className="py-12 bg-background border-b border-border/30">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <p className="text-center text-xs font-semibold tracking-widest text-foreground/40 uppercase mb-8">
                            Trusted Brands We Work With
                        </p>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 items-center">
                            {partners.map((partner) => (
                                <div key={partner.name} className="flex items-center justify-center h-12 grayscale hover:grayscale-0 transition-all duration-300 opacity-60 hover:opacity-100">
                                    <img
                                        src={partner.logoUrl}
                                        alt={partner.name}
                                        className="max-h-10 max-w-full object-contain"
                                        onError={(e) => {
                                            const target = e.currentTarget;
                                            target.style.display = "none";
                                            const fallback = target.nextElementSibling as HTMLElement;
                                            if (fallback) fallback.style.display = "flex";
                                        }}
                                    />
                                    <span
                                        className="hidden text-xs font-bold w-12 h-12 rounded-xl items-center justify-center"
                                        style={{ background: partner.bg, color: partner.fg }}
                                    >
                                        {partner.abbr}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Why Our Partners Matter */}
                <section className="py-16 bg-background">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">
                                Partnership Benefits
                            </h2>
                            <h3 className="text-3xl sm:text-4xl font-semibold">
                                Why Our Partner Network Matters to You
                            </h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {benefits.map((benefit, idx) => (
                                <div
                                    key={idx}
                                    className="bg-secondary/50 rounded-2xl p-8 hover:bg-secondary transition-colors"
                                >
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                                        <span className="text-primary font-bold text-sm">0{idx + 1}</span>
                                    </div>
                                    <h4 className="text-lg font-semibold mb-3">{benefit.title}</h4>
                                    <p className="text-foreground/70 text-sm leading-relaxed">{benefit.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Partners Grid */}
                <section className="py-24 bg-secondary/30">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">
                                Our Network
                            </h2>
                            <h3 className="text-4xl sm:text-5xl font-semibold">Meet Our Partners</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {partners.map((partner) => (
                                <div
                                    key={partner.name}
                                    className="bg-background rounded-2xl p-8 border border-border/40 hover:shadow-lg transition-shadow duration-300 flex flex-col gap-5"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-xl border border-border/20 flex items-center justify-center shrink-0 p-2 shadow-sm bg-white">
                                            <img
                                                src={partner.logoUrl}
                                                alt={`${partner.name} logo`}
                                                className="w-full h-full object-contain"
                                                style={{ background: partner.name == "Kajaria" && partner.bg as any }}
                                                onError={(e) => {
                                                    const target = e.currentTarget;
                                                    target.style.display = "none";
                                                    const fallback = target.nextElementSibling as HTMLElement;
                                                    if (fallback) fallback.style.display = "flex";
                                                }}
                                            />
                                            <span
                                                className="hidden font-bold text-sm w-full h-full rounded-lg items-center justify-center"
                                                style={{ background: partner.bg, color: partner.fg }}
                                            >
                                                {partner.abbr}
                                            </span>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-semibold">{partner.name}</h4>
                                            <span className="text-xs font-semibold tracking-widest uppercase text-foreground/50">
                                                {partner.category}
                                            </span>
                                        </div>
                                    </div>
                                    <p className="text-foreground/70 leading-relaxed text-sm">{partner.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Become a Partner */}
                <section className="py-24 bg-background">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-secondary/50 rounded-3xl p-12 text-center">
                            <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
                                Interested in Partnering With Us?
                            </h2>
                            <p className="text-foreground/70 leading-relaxed mb-8 max-w-xl mx-auto">
                                If you represent a brand or supplier that aligns with our quality standards, we'd
                                love to explore a partnership. Get in touch with our procurement team.
                            </p>
                            <Link href="/contact">
                                <Button size="lg" className="rounded-md px-8">
                                    Contact Us
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-24 bg-foreground text-background">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h2 className="text-4xl sm:text-5xl font-semibold mb-6">
                            Start Your Project Today
                        </h2>
                        <p className="text-lg text-background/80 mb-8 leading-relaxed">
                            Benefit from our trusted network of partners and our commitment to quality in every
                            build.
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
