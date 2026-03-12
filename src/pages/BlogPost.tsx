import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useRoute, Link } from "wouter";
import { posts } from "@/lib/blogData";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";

export default function BlogPost() {
    const [, params] = useRoute("/blog/:slug");
    const slug = params?.slug;
    const post = posts.find((p) => p.slug === slug);

    usePageTitle(post ? `${post.title} - Fusion Architech` : "Post Not Found - Fusion Architech");

    if (!post) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <main className="grow flex items-center justify-center pt-20" tabIndex={-1}>
                    <div className="text-center py-24 px-4">
                        <h1 className="text-4xl font-semibold mb-4">Post Not Found</h1>
                        <p className="text-foreground/60 mb-8">The blog post you're looking for doesn't exist.</p>
                        <Link href="/blog">
                            <span className="inline-flex items-center gap-2 font-semibold border-b border-foreground pb-1 hover:text-foreground/70 hover:border-foreground/70 transition-colors cursor-pointer">
                                <ArrowLeft className="w-4 h-4" /> Back to Blog
                            </span>
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const relatedPosts = posts
        .filter((p) => p.slug !== post.slug && p.category === post.category)
        .slice(0, 3);

    const otherPosts = posts
        .filter((p) => p.slug !== post.slug)
        .slice(0, 3 - relatedPosts.length);

    const suggestions = [...relatedPosts, ...otherPosts].slice(0, 3);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main id="main-content" className="grow pt-20" tabIndex={-1}>
                {/* Hero Image */}
                <div className="w-full aspect-video max-h-130 overflow-hidden">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Article */}
                <article className="py-16 bg-background">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Back link */}
                        <Link href="/blog">
                            <span className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-foreground transition-colors mb-10 cursor-pointer">
                                <ArrowLeft className="w-4 h-4" /> All Articles
                            </span>
                        </Link>

                        {/* Meta */}
                        <span className="inline-block text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary px-3 py-1 rounded-full mb-6">
                            {post.category}
                        </span>
                        <h1 className="text-4xl sm:text-5xl font-semibold leading-tight mb-6">
                            {post.title}
                        </h1>
                        <div className="flex items-center gap-6 text-sm text-foreground/50 mb-12 pb-12 border-b border-border/40">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="w-4 h-4" />
                                {post.readTime}
                            </span>
                        </div>

                        {/* Body */}
                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                            <p className="text-lg text-foreground/80 leading-relaxed mb-10">
                                {post.content.intro}
                            </p>

                            {post.content.sections.map((section, idx) => (
                                <div key={idx} className="mb-10">
                                    <h2 className="text-2xl font-semibold mb-4 text-foreground">
                                        {section.heading}
                                    </h2>
                                    <p className="text-foreground/70 leading-relaxed">{section.body}</p>
                                </div>
                            ))}

                            <div className="mt-12 p-8 bg-secondary/50 rounded-2xl border-l-4 border-primary">
                                <p className="text-foreground/80 leading-relaxed italic">
                                    {post.content.conclusion}
                                </p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="mt-16 p-10 bg-foreground text-background rounded-2xl text-center">
                            <h3 className="text-2xl font-semibold mb-3">Ready to Start Your Project?</h3>
                            <p className="text-background/70 mb-6 leading-relaxed">
                                Let's turn your vision into reality. Get in touch with our team today.
                            </p>
                            <Link href="/contact">
                                <span className="inline-flex items-center gap-2 bg-background text-foreground font-semibold px-6 py-3 rounded-md hover:bg-background/90 transition-colors cursor-pointer">
                                    Get a Free Consultation <ArrowRight className="w-4 h-4" />
                                </span>
                            </Link>
                        </div>
                    </div>
                </article>

                {/* Related Posts */}
                {suggestions.length > 0 && (
                    <section className="py-16 bg-secondary/30">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <h2 className="text-2xl font-semibold mb-10">More Articles</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {suggestions.map((related) => (
                                    <Link key={related.slug} href={`/blog/${related.slug}`}>
                                        <a className="group bg-background rounded-2xl overflow-hidden border border-border/40 hover:shadow-lg transition-shadow duration-300 flex flex-col">
                                            <div className="aspect-video overflow-hidden">
                                                <img
                                                    src={related.image}
                                                    alt={related.title}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                                />
                                            </div>
                                            <div className="p-6 flex flex-col grow">
                                                <span className="inline-block text-xs font-semibold tracking-widest uppercase bg-primary/10 text-primary px-3 py-1 rounded-full mb-3 w-fit">
                                                    {related.category}
                                                </span>
                                                <h3 className="text-lg font-semibold mb-2 leading-snug group-hover:text-foreground/70 transition-colors">
                                                    {related.title}
                                                </h3>
                                                <p className="text-foreground/60 text-sm leading-relaxed grow">
                                                    {related.excerpt}
                                                </p>
                                                <div className="flex items-center justify-between text-xs text-foreground/40 pt-4 mt-4 border-t border-border/40">
                                                    <span className="flex items-center gap-1.5">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        {related.date}
                                                    </span>
                                                    <span className="flex items-center gap-1.5">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {related.readTime}
                                                    </span>
                                                </div>
                                            </div>
                                        </a>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </div>
    );
}
