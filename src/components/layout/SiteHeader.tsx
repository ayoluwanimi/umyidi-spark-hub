import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu";

const navLinkCls = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "px-2 py-1 text-sm font-semibold text-foreground underline underline-offset-4"
    : "px-2 py-1 text-sm font-medium text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors";

const menuLinkCls = "px-2 py-1 text-sm text-foreground/80 hover:text-foreground hover:underline underline-offset-4 transition-colors";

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

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-2 py-1 text-sm font-medium">Projects</NavigationMenuTrigger>
                <NavigationMenuContent className="p-3 bg-popover text-popover-foreground rounded-md shadow-md z-50">
                  <div className="grid gap-2 w-64">
                    <NavigationMenuLink asChild>
                      <Link to="/projects#ideate-nigeria" className={menuLinkCls}>Ideate Nigeria Youth Enterprise Challenge</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/projects#youth-ideas" className={menuLinkCls}>Youth Ideas Challenge</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/projects#ezumezu" className={menuLinkCls}>Ezumezu: The Podcast</Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-2 py-1 text-sm font-medium">Community</NavigationMenuTrigger>
                <NavigationMenuContent className="p-3 bg-popover text-popover-foreground rounded-md shadow-md z-50">
                  <div className="grid gap-2 w-64">
                    <NavigationMenuLink asChild>
                      <Link to="/community#about" className={menuLinkCls}>About</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/community#register" className={menuLinkCls}>Register for a Program</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/community#membership" className={menuLinkCls}>Become a Member/Volunteer</Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="px-2 py-1 text-sm font-medium">About UMYIDI</NavigationMenuTrigger>
                <NavigationMenuContent className="p-3 bg-popover text-popover-foreground rounded-md shadow-md z-50">
                  <div className="grid gap-2 w-64">
                    <NavigationMenuLink asChild>
                      <Link to="/about#history" className={menuLinkCls}>History</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/about#mission-vision" className={menuLinkCls}>Mission & Vision</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/about#board" className={menuLinkCls}>Board of Directors</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/about#youth-advisory" className={menuLinkCls}>Youth Advisory Board</Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link to="/about#partnership" className={menuLinkCls}>Partnership</Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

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

                <div className="pt-2">
                  <span className="px-2 py-1 text-xs uppercase tracking-wide text-muted-foreground">Projects</span>
                  <div className="mt-1 grid gap-1">
                    <NavLink to="/projects" className={navLinkCls}>All Projects</NavLink>
                    <NavLink to="/projects#ideate-nigeria" className={`${menuLinkCls} pl-4`}>Ideate Nigeria Youth Enterprise Challenge</NavLink>
                    <NavLink to="/projects#youth-ideas" className={`${menuLinkCls} pl-4`}>Youth Ideas Challenge</NavLink>
                    <NavLink to="/projects#ezumezu" className={`${menuLinkCls} pl-4`}>Ezumezu: The Podcast</NavLink>
                  </div>
                </div>

                <div className="pt-3">
                  <span className="px-2 py-1 text-xs uppercase tracking-wide text-muted-foreground">Community</span>
                  <div className="mt-1 grid gap-1">
                    <NavLink to="/community" className={navLinkCls}>Community</NavLink>
                    <NavLink to="/community#about" className={`${menuLinkCls} pl-4`}>About</NavLink>
                    <NavLink to="/community#register" className={`${menuLinkCls} pl-4`}>Register for a Program</NavLink>
                    <NavLink to="/community#membership" className={`${menuLinkCls} pl-4`}>Become a Member/Volunteer</NavLink>
                  </div>
                </div>

                <div className="pt-3">
                  <span className="px-2 py-1 text-xs uppercase tracking-wide text-muted-foreground">About UMYIDI</span>
                  <div className="mt-1 grid gap-1">
                    <NavLink to="/about" className={navLinkCls}>About UMYIDI</NavLink>
                    <NavLink to="/about#history" className={`${menuLinkCls} pl-4`}>History</NavLink>
                    <NavLink to="/about#mission-vision" className={`${menuLinkCls} pl-4`}>Mission & Vision</NavLink>
                    <NavLink to="/about#board" className={`${menuLinkCls} pl-4`}>Board of Directors</NavLink>
                    <NavLink to="/about#youth-advisory" className={`${menuLinkCls} pl-4`}>Youth Advisory Board</NavLink>
                    <NavLink to="/about#partnership" className={`${menuLinkCls} pl-4`}>Partnership</NavLink>
                  </div>
                </div>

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
