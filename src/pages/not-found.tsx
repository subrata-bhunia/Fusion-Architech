import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, Search, ArrowLeft } from "lucide-react";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("404 - Page Not Found");
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-grow flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 bg-background" tabIndex={-1}>
        <div className="max-w-2xl w-full text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-[200px] sm:text-[250px] font-bold text-foreground/10 leading-none select-none">
              404
            </h1>
          </div>

          {/* Error Message */}
          <div className="mb-12 -mt-32">
            <h2 className="text-4xl sm:text-5xl font-semibold text-foreground mb-6">
              Page Not Found
            </h2>
            <p className="text-lg sm:text-xl text-foreground/70 leading-relaxed mb-8 max-w-lg mx-auto">
              Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/">
              <Button size="lg" className="rounded-md px-8">
                <Home className="mr-2 h-5 w-5" />
                Back to Home
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="rounded-md px-8">
                <Search className="mr-2 h-5 w-5" />
                Contact Support
              </Button>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="mt-16 pt-8 border-t border-border/40">
            <p className="text-sm text-foreground/60 mb-4">You might be looking for:</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/about">
                <span className="text-sm text-foreground/70 hover:text-foreground transition-colors underline underline-offset-4">
                  About Us
                </span>
              </Link>
              <span className="text-foreground/30">•</span>
              <Link href="/services">
                <span className="text-sm text-foreground/70 hover:text-foreground transition-colors underline underline-offset-4">
                  Services
                </span>
              </Link>
              <span className="text-foreground/30">•</span>
              <Link href="/portfolio">
                <span className="text-sm text-foreground/70 hover:text-foreground transition-colors underline underline-offset-4">
                  Portfolio
                </span>
              </Link>
              <span className="text-foreground/30">•</span>
              <Link href="/reviews">
                <span className="text-sm text-foreground/70 hover:text-foreground transition-colors underline underline-offset-4">
                  Reviews
                </span>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
