export default function Footer() {
  const socialLinks = [
    {
      label: "Instagram",
      href: "https://instagram.com",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      )
    },
    {
      label: "Facebook",
      href: "https://facebook.com",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
    },
    {
      label: "YouTube",
      href: "https://youtube.com",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
        </svg>
      )
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      )
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/918248894323",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      )
    }
  ];

  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-foreground font-display mb-6">Fusion Architech</h3>
            <p className="text-foreground/70 text-sm leading-relaxed max-w-xs mb-8">
              Innovative architectural solutions that blend creativity, functionality, and sustainability.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-border/60 text-foreground/60 hover:text-foreground hover:border-foreground transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="/about" className="text-foreground/70 hover:text-foreground text-sm">About Us</a></li>
              <li><a href="/portfolio" className="text-foreground/70 hover:text-foreground text-sm">Our Portfolio</a></li>
              <li><a href="/blog" className="text-foreground/70 hover:text-foreground text-sm">Blog</a></li>
              <li><a href="/reviews" className="text-foreground/70 hover:text-foreground text-sm">Testimonials</a></li>
              <li><a href="/contact" className="text-foreground/70 hover:text-foreground text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="/services#designing" className="text-foreground/70 hover:text-foreground text-sm">Designing</a></li>
              <li><a href="/services#civil-work" className="text-foreground/70 hover:text-foreground text-sm">Civil Work</a></li>
              <li><a href="/services#interior-designing" className="text-foreground/70 hover:text-foreground text-sm">Interior Designing</a></li>
              <li><a href="/services#residential" className="text-foreground/70 hover:text-foreground text-sm">Residential</a></li>
              <li><a href="/services#commercial" className="text-foreground/70 hover:text-foreground text-sm">Commercial</a></li>
              <li><a href="/services#industrial" className="text-foreground/70 hover:text-foreground text-sm">Industrial</a></li>
              <li><a href="/services#material-supply" className="text-foreground/70 hover:text-foreground text-sm">Material Supply</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="text-foreground/70 text-sm">London, UK</li>
              <li className="text-foreground/70 text-sm">New York, USA</li>
            </ul>
            <div className="mt-8">
              <a href="mailto:hello@fusionarchitec.com" className="inline-flex items-center text-sm font-semibold underline underline-offset-4">
                hello@fusionarchitec.com
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50">
            © {new Date().getFullYear()} Fusion Architech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy-policy" className="text-sm text-foreground/50 hover:text-foreground">Privacy Policy</a>
            <a href="/terms-of-service" className="text-sm text-foreground/50 hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
