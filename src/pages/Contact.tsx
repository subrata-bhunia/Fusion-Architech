import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Clock, MessageCircle, ArrowRight, Instagram, Facebook, Youtube, Linkedin, Loader2 } from "lucide-react";
import { usePageTitle } from "@/hooks/usePageTitle";
import { useState } from "react";

export default function Contact() {
  usePageTitle("Contact Us - Get In Touch");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState({
    firstName: "", lastName: "", email: "", phone: "", service: "", message: "",
  });

  const set = (k: keyof typeof fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      const plainText = `New Contact Form Submission\n\nName: ${fields.firstName} ${fields.lastName}\nEmail: ${fields.email}\nPhone: ${fields.phone || "Not provided"}\nService: ${fields.service || "Not specified"}\n\nMessage:\n${fields.message}`.trim();

      const emailHtml = `
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
</head>
<body style="font-family: Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial; margin:0; padding:0; background:#f3f6fb;">
  <span style="display:none; max-height:0; overflow:hidden;">New enquiry from ${fields.firstName} ${fields.lastName} — ${fields.service || 'Service not specified'}</span>
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
    <tr>
      <td align="center" style="padding:28px 16px;">
        <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="background:#ffffff; border-radius:14px; overflow:hidden;">
          <tr>
            <td style="background:linear-gradient(90deg,#0ea5a4,#2563eb); padding:22px 24px; color:#fff;">
              <table width="100%" role="presentation">
                <tr>
                  <td style="vertical-align:middle;">
                    <div style="font-weight:700; font-size:18px;">Fusion Architech</div>
                    <div style="font-size:12px; opacity:0.9; margin-top:4px;">New contact enquiry</div>
                  </td>
                  <td style="text-align:right; vertical-align:middle;">
                    <div style="width:44px; height:44px; border-radius:10px; background:rgba(255,255,255,0.12); display:inline-flex; align-items:center; justify-content:center; font-weight:700;">FA</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 24px;">
              <h2 style="margin:0 0 8px 0; font-size:16px; color:#0f172a;">You've received a new message</h2>
              <p style="margin:0 0 16px 0; color:#475569; font-size:13px;">Details submitted via the contact form.</p>

              <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="font-size:14px; color:#0f172a;">
                <tr><td style="padding:10px 0; width:130px; font-weight:600; color:#334155;">Name</td><td style="padding:10px 0;">${fields.firstName} ${fields.lastName}</td></tr>
                <tr><td style="padding:10px 0; font-weight:600; color:#334155;">Email</td><td style="padding:10px 0;"><a href="mailto:${fields.email}" style="color:#2563eb; text-decoration:none;">${fields.email}</a></td></tr>
                <tr><td style="padding:10px 0; font-weight:600; color:#334155;">Phone</td><td style="padding:10px 0;">${fields.phone || 'Not provided'}</td></tr>
                <tr><td style="padding:10px 0; font-weight:600; color:#334155;">Service</td><td style="padding:10px 0;">${fields.service || 'Not specified'}</td></tr>
              </table>

              <div style="margin-top:18px; padding:16px; background:#f8fafc; border-radius:10px; color:#334155; line-height:1.6;">
                ${fields.message ? fields.message.replace(/\n/g, '<br/>') : '<em>No message provided</em>'}
              </div>

              <div style="margin-top:18px; text-align:left;">
                <a href="mailto:${fields.email}?subject=Re:%20Your%20enquiry%20to%20Fusion%20Architech" style="background:#2563eb; color:#fff; text-decoration:none; padding:10px 16px; border-radius:8px; font-weight:600; display:inline-block;">Reply to sender</a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:14px 20px; background:#fafbfd; border-top:1px solid #eef2f7; font-size:12px; color:#64748b;">
              <div>Fusion Architech • Coimbatore, Tamil Nadu</div>
              <div style="margin-top:6px;"><a href="mailto:hello@fusionarchitec.com" style="color:#64748b; text-decoration:none;">hello@fusionarchitec.com</a></div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `.trim();

      const res = await fetch("https://69b86c4f0024e5f38db5.fra.appwrite.run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: "s.bhunia1999@gmail.com",
          subject: `New enquiry from ${fields.firstName} ${fields.lastName}`,
          text: plainText,
          html: emailHtml,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setFields({
          firstName: "", lastName: "", email: "", phone: "", service: "", message: "",
        });
      } else {
        const data = await res.json().catch(() => ({})) as { message?: string };
        setError(data.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  const socials = [
    { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
    { icon: Facebook, label: "Facebook", href: "https://facebook.com" },
    { icon: Youtube, label: "YouTube", href: "https://youtube.com" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="grow pt-20" tabIndex={-1}>

        {/* Split Hero + Form */}
        <section className="bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

              {/* Left — Info Panel */}
              <div className="py-20 lg:py-32 lg:pr-16 flex flex-col justify-between gap-16">
                <div>
                  <p className="text-sm font-semibold tracking-widest text-foreground/50 uppercase mb-4">
                    Contact Us
                  </p>
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] mb-6">
                    Let's Build<br />Something Great
                  </h1>
                  <p className="text-lg text-foreground/60 leading-relaxed max-w-md">
                    Have a project in mind or just want to explore what's possible? We'd love to hear from you.
                  </p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="tel:+918248894323"
                    className="flex items-center gap-3 px-5 py-4 rounded-xl border border-border/50 hover:border-foreground/30 hover:bg-secondary/50 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="text-sm">
                      <p className="text-foreground/50 text-xs mb-0.5">Call us</p>
                      <p className="font-semibold">+91 82488 94323</p>
                    </div>
                    <ArrowRight className="w-4 h-4 ml-auto text-foreground/30 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                  <a
                    href="https://wa.me/918248894323"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-5 py-4 rounded-xl border border-border/50 hover:border-green-500/50 hover:bg-green-500/5 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="text-sm">
                      <p className="text-foreground/50 text-xs mb-0.5">WhatsApp</p>
                      <p className="font-semibold">Chat with us</p>
                    </div>
                    <ArrowRight className="w-4 h-4 ml-auto text-foreground/30 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>

                {/* Info Items */}
                <div className="space-y-5 border-t border-border/40 pt-8">
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-foreground/40 shrink-0" />
                    <a href="mailto:hello@fusionarchitec.com" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
                      hello@fusionarchitec.com
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <MapPin className="w-5 h-5 text-foreground/40 shrink-0" />
                    <span className="text-foreground/70 text-sm">Coimbatore, Tamil Nadu, India</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Clock className="w-5 h-5 text-foreground/40 shrink-0" />
                    <span className="text-foreground/70 text-sm">Mon – Sat: 9 AM – 6 PM</span>
                  </div>
                </div>

                {/* Socials */}
                <div className="flex gap-3">
                  {socials.map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center hover:bg-secondary hover:border-foreground/20 transition-all"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Right — Form Panel */}
              <div className="lg:pl-16 lg:border-l border-border/30 py-20 lg:py-32 flex items-center">
                {submitted ? (
                  <div className="flex flex-col items-start gap-4 max-w-md">
                    <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <svg className="w-7 h-7 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h2 className="text-3xl font-semibold">Message Sent!</h2>
                    <p className="text-foreground/60 leading-relaxed">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <Button variant="outline" className="mt-2 rounded-md" onClick={() => setSubmitted(false)}>
                      Send Another
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-5">
                    <div>
                      <h2 className="text-3xl font-semibold mb-1">Send a Message</h2>
                      <p className="text-sm text-foreground/50">We'll respond within 24 hours.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="firstName" className="text-xs font-semibold tracking-wide text-foreground/50 uppercase">First Name</label>
                        <Input id="firstName" placeholder="Priya" required value={fields.firstName} onChange={set("firstName")} className="bg-secondary/40 border-border/40 rounded-lg" />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="lastName" className="text-xs font-semibold tracking-wide text-foreground/50 uppercase">Last Name</label>
                        <Input id="lastName" placeholder="Sharma" required value={fields.lastName} onChange={set("lastName")} className="bg-secondary/40 border-border/40 rounded-lg" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-semibold tracking-wide text-foreground/50 uppercase">Email</label>
                      <Input id="email" type="email" placeholder="priya@example.com" required value={fields.email} onChange={set("email")} className="bg-secondary/40 border-border/40 rounded-lg" />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-xs font-semibold tracking-wide text-foreground/50 uppercase">Phone</label>
                      <Input id="phone" type="tel" placeholder="+91 98765 43210" value={fields.phone} onChange={set("phone")} className="bg-secondary/40 border-border/40 rounded-lg" />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="service" className="text-xs font-semibold tracking-wide text-foreground/50 uppercase">Service Interested In</label>
                      <select
                        id="service"
                        value={fields.service}
                        onChange={set("service")}
                        className="w-full rounded-lg border border-border/40 bg-secondary/40 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      >
                        <option value="">Select a service…</option>
                        <option>Designing</option>
                        <option>Civil Work</option>
                        <option>Interior Designing</option>
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Industrial</option>
                        <option>Material Supply</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-xs font-semibold tracking-wide text-foreground/50 uppercase">Message</label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your project, size, budget, timeline…"
                        rows={4}
                        required
                        value={fields.message}
                        onChange={set("message")}
                        className="bg-secondary/40 border-border/40 rounded-lg resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-sm text-destructive bg-destructive/10 rounded-lg px-4 py-3">{error}</p>
                    )}

                    <Button type="submit" size="lg" className="w-full rounded-lg gap-2" disabled={sending}>
                      {sending
                        ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                        : <>Send Message <ArrowRight className="w-4 h-4" /></>}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-secondary/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div>
                <p className="text-xs font-semibold tracking-widest text-foreground/50 uppercase mb-3">Visit Us</p>
                <h2 className="text-3xl font-semibold mb-4">Our Studio</h2>
                <p className="text-foreground/60 leading-relaxed mb-6 text-sm">
                  We're based in Coimbatore, Tamil Nadu. Book a studio visit and see past project samples in person.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-foreground/40 mt-0.5 shrink-0" />
                    <span className="text-foreground/70">Coimbatore, Tamil Nadu – 641 001</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-foreground/40 mt-0.5 shrink-0" />
                    <span className="text-foreground/70">Mon – Sat: 9 AM – 6 PM</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-foreground/40 mt-0.5 shrink-0" />
                    <a href="tel:+918248894323" className="text-foreground/70 hover:text-foreground transition-colors">
                      +91 82488 94323
                    </a>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-lg" style={{ height: "380px" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125323.32574915!2d76.8854834!3d11.0168445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Fusion Architech Studio Location"
                />
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}

