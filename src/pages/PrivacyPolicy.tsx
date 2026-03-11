import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function PrivacyPolicy() {
    usePageTitle("Privacy Policy - Fusion Architech");

    const sections = [
        {
            title: "Information We Collect",
            content: [
                "Personal identification information (name, email address, phone number) when you fill out our contact form or request a quote.",
                "Usage data such as pages visited, time spent on the site, and referring URLs, collected automatically through standard web analytics.",
                "Communications you send us, including enquiry details and project requirements."
            ]
        },
        {
            title: "How We Use Your Information",
            content: [
                "To respond to your enquiries and provide the services you request.",
                "To send project updates, quotes, and relevant communications related to your engagement with us.",
                "To improve our website and services based on aggregated usage data.",
                "We do not sell, trade, or rent your personal information to third parties."
            ]
        },
        {
            title: "Data Security",
            content: [
                "We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction.",
                "All data transmissions on our website are encrypted using SSL/TLS technology.",
                "Access to your personal data is restricted to authorised personnel only."
            ]
        },
        {
            title: "Cookies",
            content: [
                "Our website may use cookies to enhance your browsing experience and collect anonymous analytics data.",
                "You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.",
                "Disabling cookies may affect certain features or services on our website."
            ]
        },
        {
            title: "Third-Party Links",
            content: [
                "Our website may contain links to third-party websites. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites.",
                "We encourage you to review the privacy policy of every site you visit."
            ]
        },
        {
            title: "Your Rights",
            content: [
                "You have the right to access, correct, or delete any personal information we hold about you.",
                "You may opt out of receiving communications from us at any time by contacting us directly.",
                "To exercise any of these rights, please reach out to us via the Contact page."
            ]
        },
        {
            title: "Changes to This Policy",
            content: [
                "We reserve the right to update this Privacy Policy at any time. Changes will be posted on this page with an updated effective date.",
                "We encourage you to review this page periodically to stay informed about how we protect your information."
            ]
        }
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main id="main-content" className="grow pt-20" tabIndex={-1}>
                {/* Hero */}
                <section className="py-20 bg-secondary/50">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <h2 className="text-sm font-semibold tracking-widest text-foreground/60 uppercase mb-3">Legal</h2>
                        <h1 className="text-5xl sm:text-6xl font-semibold text-foreground leading-tight mb-4">Privacy Policy</h1>
                        <p className="text-foreground/60 text-sm">Effective date: March 12, 2026</p>
                    </div>
                </section>

                {/* Content */}
                <section className="py-20 bg-background">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <p className="text-foreground/70 leading-relaxed mb-12 text-lg">
                            At <strong className="text-foreground">Fusion Architech</strong>, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard the information you provide when visiting our website or engaging with our services.
                        </p>

                        <div className="space-y-12">
                            {sections.map((section, idx) => (
                                <div key={idx}>
                                    <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>
                                    <ul className="space-y-3">
                                        {section.content.map((item, i) => (
                                            <li key={i} className="flex gap-3 text-foreground/70 leading-relaxed">
                                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 p-8 bg-secondary/50 rounded-2xl">
                            <h2 className="text-xl font-semibold mb-3">Contact Us</h2>
                            <p className="text-foreground/70 leading-relaxed">
                                If you have any questions about this Privacy Policy, please contact us at{" "}
                                <a href="mailto:hello@fusionarchitec.com" className="underline underline-offset-4 text-foreground hover:text-foreground/70">
                                    hello@fusionarchitec.com
                                </a>{" "}
                                or call us at{" "}
                                <a href="tel:+918248894323" className="underline underline-offset-4 text-foreground hover:text-foreground/70">
                                    +91 82488 94323
                                </a>.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
