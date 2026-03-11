import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function TermsOfService() {
    usePageTitle("Terms of Service - Fusion Architech");

    const sections = [
        {
            title: "Acceptance of Terms",
            content: [
                "By accessing and using the Fusion Architech website, you accept and agree to be bound by these Terms of Service.",
                "If you do not agree to these terms, please do not use our website or services.",
                "We reserve the right to modify these terms at any time. Continued use of the site following any changes constitutes your acceptance of the revised terms."
            ]
        },
        {
            title: "Services",
            content: [
                "Fusion Architech provides architectural design, civil work, interior designing, residential, commercial, industrial, and material supply services.",
                "Service availability, scope, and pricing are subject to change without prior notice.",
                "All project engagements are subject to a separate written agreement between you and Fusion Architech."
            ]
        },
        {
            title: "Intellectual Property",
            content: [
                "All content on this website — including text, graphics, logos, images, and design concepts — is the property of Fusion Architech and is protected by applicable copyright and intellectual property laws.",
                "You may not reproduce, distribute, or create derivative works from any content on this site without our express written permission.",
                "Architectural drawings, renderings, and designs created for a project remain the intellectual property of Fusion Architech until full payment is received."
            ]
        },
        {
            title: "User Conduct",
            content: [
                "You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others.",
                "You must not use our website to transmit any unsolicited or unauthorised advertising or promotional material.",
                "Any attempt to gain unauthorised access to our systems or disrupt our services is strictly prohibited."
            ]
        },
        {
            title: "Quotations & Payments",
            content: [
                "All quotations provided are estimates based on the information supplied and are valid for 30 days unless otherwise stated.",
                "Final pricing is subject to a detailed site assessment and formal agreement.",
                "Payment terms, milestones, and schedules will be outlined in the individual project contract."
            ]
        },
        {
            title: "Limitation of Liability",
            content: [
                "Fusion Architech shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or services.",
                "Our total liability in connection with any claim arising from these terms shall not exceed the amount paid by you for the services in question.",
                "We do not warrant that the website will be error-free or uninterrupted at all times."
            ]
        },
        {
            title: "Governing Law",
            content: [
                "These Terms of Service shall be governed by and construed in accordance with the laws of India.",
                "Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts located in India.",
                "If any provision of these terms is found to be unenforceable, the remaining provisions shall continue in full force and effect."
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
                        <h1 className="text-5xl sm:text-6xl font-semibold text-foreground leading-tight mb-4">Terms of Service</h1>
                        <p className="text-foreground/60 text-sm">Effective date: March 12, 2026</p>
                    </div>
                </section>

                {/* Content */}
                <section className="py-20 bg-background">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <p className="text-foreground/70 leading-relaxed mb-12 text-lg">
                            Please read these Terms of Service carefully before using the <strong className="text-foreground">Fusion Architech</strong> website or engaging any of our services. These terms govern your relationship with us.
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
                            <h2 className="text-xl font-semibold mb-3">Questions?</h2>
                            <p className="text-foreground/70 leading-relaxed">
                                If you have any questions about these Terms of Service, please contact us at{" "}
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
