import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinkCls = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "px-2 py-1 text-sm font-semibold text-foreground underline underline-offset-4"
    : "px-2 py-1 text-sm font-medium text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto flex h-16 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-Display text-lg font-semibold">
          <img src="/favicon.ico" alt="UMYIDI logo" className="h-6 w-6" />
          <span>UMYIDI</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main">
          <NavLink to="/" end className={navLinkCls}>Home</NavLink>
          <NavLink to="/projects" className={navLinkCls}>Projects</NavLink>
          <NavLink to="/community" className={navLinkCls}>Community</NavLink>
          <NavLink to="/about" className={navLinkCls}>About</NavLink>
          <NavLink to="/services" className={navLinkCls}>Services</NavLink>
          <NavLink to="/blog" className={navLinkCls}>Blog</NavLink>
          <NavLink to="/contact" className={navLinkCls}>Contact</NavLink>
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <nav className="mt-6 grid gap-2" aria-label="Mobile">
                <NavLink to="/" end className={navLinkCls}>Home</NavLink>
                <NavLink to="/projects" className={navLinkCls}>Projects</NavLink>
                <NavLink to="/community" className={navLinkCls}>Community</NavLink>
                <NavLink to="/about" className={navLinkCls}>About</NavLink>
                <NavLink to="/services" className={navLinkCls}>Services</NavLink>
                <NavLink to="/blog" className={navLinkCls}>Blog</NavLink>
                <NavLink to="/contact" className={navLinkCls}>Contact</NavLink>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
