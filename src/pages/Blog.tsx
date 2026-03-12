import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useState } from "react";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { posts } from "@/lib/blogData";

const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

export default function Blog() {
    usePageTitle("Blog - Fusion Architech");
    const [activeCategory, setActiveCategory] = useState("All");

    const filtered =
        activeCategory === "All"
            ? posts
            : posts.filter((p) => p.category === activeCategory);

    const featured = posts.find((p) => p.featured);
    const rest = filtered.filter((p) => !p.featured || activeCategory !== "All");

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main id="main-content" className="grow pt-20" tabIndex={-1}>
                {/* Hero */}
                <section className="py-20 bg-secondary/50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">
                            Our Blog
                        </h2>
                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.1] mb-6">
                            Insights & Ideas
                        </h1>
                        <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl leading-relaxed">
                            Explore tips, trends, and expertise from our team of architects, designers, and civil engineers.
                        </p>
                    </div>
                </section>

                {/* Featured Post */}
                {activeCategory === "All" && featured && (
                    <section className="py-16 bg-background">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <p className="text-xs font-bold tracking-widest uppercase text-foreground/50 mb-6">
                                Featured Post
                            </p>
                            <div className="group grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                                <div className="aspect-video rounded-2xl overflow-hidden">
                                    <img
                                        src={featured.image}
                                        alt={featured.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                                <div>
                                    <span className="inline-block text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary px-3 py-1 rounded-full mb-4">
                                        {featured.category}
                                    </span>
                                    <h2 className="text-3xl sm:text-4xl font-semibold mb-4 leading-snug">
                                        {featured.title}
                                    </h2>
                                    <p className="text-foreground/70 leading-relaxed mb-6">{featured.excerpt}</p>
                                    <div className="flex items-center gap-5 text-sm text-foreground/50 mb-8">
                                        <span className="flex items-center gap-1.5">
                                            <Calendar className="w-4 h-4" />
                                            {featured.date}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Clock className="w-4 h-4" />
                                            {featured.readTime}
                                        </span>
                                    </div>
                                    <a
                                        href={`/blog/${featured.slug}`}
                                        className="inline-flex items-center gap-2 font-semibold border-b border-foreground pb-1 hover:text-foreground/70 hover:border-foreground/70 transition-colors"
                                    >
                                        Read Article <ArrowRight className="w-4 h-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* Filter Tabs + Grid */}
                <section className="py-16 bg-secondary/30">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Category Filter */}
                        <div className="flex flex-wrap gap-2 mb-12">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-background border border-border/60 text-foreground/70 hover:text-foreground hover:border-foreground/40"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Posts Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {rest.map((post) => (
                                <a
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group bg-background rounded-2xl overflow-hidden border border-border/40 hover:shadow-lg transition-shadow duration-300 flex flex-col"
                                >
                                    <div className="aspect-video overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="p-6 flex flex-col grow">
                                        <span className="inline-block text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary px-3 py-1 rounded-full mb-4 w-fit">
                                            {post.category}
                                        </span>
                                        <h3 className="text-xl font-semibold mb-3 leading-snug group-hover:text-foreground/70 transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="text-foreground/60 text-sm leading-relaxed mb-6 grow">
                                            {post.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between text-xs text-foreground/40 pt-4 border-t border-border/40">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar className="w-3.5 h-3.5" />
                                                {post.date}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Clock className="w-3.5 h-3.5" />
                                                {post.readTime}
                                            </span>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>

                        {filtered.length === 0 && (
                            <p className="text-center text-foreground/50 py-24">
                                No posts found in this category.
                            </p>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
