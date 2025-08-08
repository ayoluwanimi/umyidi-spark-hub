import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

const linkCls = "text-sm text-foreground/80 hover:text-foreground transition-colors";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-border bg-background">
      <div className="container py-10 grid gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-Display text-lg font-semibold">
            <img src="/favicon.ico" alt="UMYIDI logo" className="h-6 w-6" />
            <span>UMYIDI</span>
          </Link>
          <p className="mt-3 text-sm text-muted-foreground max-w-sm">
            Empowering youth through inclusive programs, challenges, and community.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-3">Explore</h3>
          <nav className="grid gap-2" aria-label="Footer Explore">
            <Link to="/projects" className={linkCls}>Projects</Link>
            <Link to="/community" className={linkCls}>Community</Link>
            <Link to="/about" className={linkCls}>About</Link>
            <Link to="/services" className={linkCls}>Services</Link>
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-3">Resources</h3>
          <nav className="grid gap-2" aria-label="Footer Resources">
            <Link to="/blog" className={linkCls}>Blog</Link>
            <Link to="/gallery" className={linkCls}>Gallery</Link>
            <Link to="/contact" className={linkCls}>Contact</Link>
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-3">Follow</h3>
          <div className="flex gap-3">
            <a href="#" aria-label="Facebook" className="text-foreground/70 hover:text-foreground"><Facebook size={18} /></a>
            <a href="#" aria-label="Instagram" className="text-foreground/70 hover:text-foreground"><Instagram size={18} /></a>
            <a href="#" aria-label="Twitter" className="text-foreground/70 hover:text-foreground"><Twitter size={18} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {year} UMYIDI. All rights reserved.</p>
          <p>
            Built for accessibility and inclusion.
          </p>
        </div>
      </div>
    </footer>
  );
}
