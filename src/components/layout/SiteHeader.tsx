import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinkCls = ({ isActive }: { isActive: boolean }) =>
  isActive ? "text-primary" : "text-foreground/80 hover:text-foreground";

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
        <nav className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavLink to="/" end className={navLinkCls}>
                  Home
                </NavLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Projects</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:w-[420px] lg:w-[520px] lg:grid-cols-2">
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/projects#ideate-nigeria" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Ideate Nigeria Youth Enterprise Challenge</div>
                          <p className="text-sm text-muted-foreground">Annual challenge spotlighting youth-led solutions.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/projects#youth-ideas" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Youth Ideas Challenge</div>
                          <p className="text-sm text-muted-foreground">Crowdsourcing bold, inclusive youth ideas.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/projects#ezumezu" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Ezumezu: The Podcast</div>
                          <p className="text-sm text-muted-foreground">Stories and perspectives from youths.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>Community</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:w-[420px] lg:w-[520px] lg:grid-cols-2">
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/community#about" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">About</div>
                          <p className="text-sm text-muted-foreground">Who we are and how we work with communities.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/community#register" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Register for a Program</div>
                          <p className="text-sm text-muted-foreground">Join upcoming workshops and challenges.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/community#membership" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Become a Member/Volunteer</div>
                          <p className="text-sm text-muted-foreground">Contribute skills and time to empower others.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>About UMYIDI</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid gap-3 p-4 md:w-[420px] lg:w-[520px] lg:grid-cols-2">
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/about#history" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">History</div>
                          <p className="text-sm text-muted-foreground">Our journey and milestones.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/about#mission-vision" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Mission & Vision</div>
                          <p className="text-sm text-muted-foreground">Inclusive empowerment for all youths.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/about#board" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Board of Directors</div>
                          <p className="text-sm text-muted-foreground">Governance and leadership.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li>
                      <NavigationMenuLink asChild>
                        <a href="/about#youth-advisory" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Youth Advisory Board</div>
                          <p className="text-sm text-muted-foreground">Guided by youth voices.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                    <li className="lg:col-span-2">
                      <NavigationMenuLink asChild>
                        <a href="/about#partnership" className="block rounded-md p-3 hover:bg-accent">
                          <div className="font-medium">Partnership</div>
                          <p className="text-sm text-muted-foreground">Collaborate to scale impact.</p>
                        </a>
                      </NavigationMenuLink>
                    </li>
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavLink to="/services" className={navLinkCls}>
                  Services
                </NavLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavLink to="/blog" className={navLinkCls}>
                  Blog
                </NavLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavLink to="/contact" className={navLinkCls}>
                  Contact Us
                </NavLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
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
              <nav className="mt-6 space-y-1">
                <NavLink to="/" end className={navLinkCls}>Home</NavLink>
                <a href="/projects#ideate-nigeria" className="block py-2">Ideate Nigeria Youth Enterprise Challenge</a>
                <a href="/projects#youth-ideas" className="block py-2">Youth Ideas Challenge</a>
                <a href="/projects#ezumezu" className="block py-2">Ezumezu: The Podcast</a>
                <a href="/community#about" className="block py-2">About</a>
                <a href="/community#register" className="block py-2">Register for a Program</a>
                <a href="/community#membership" className="block py-2">Become a Member/Volunteer</a>
                <a href="/about#history" className="block py-2">History</a>
                <a href="/about#mission-vision" className="block py-2">Mission & Vision</a>
                <a href="/about#board" className="block py-2">Board of Directors</a>
                <a href="/about#youth-advisory" className="block py-2">Youth Advisory Board</a>
                <a href="/about#partnership" className="block py-2">Partnership</a>
                <NavLink to="/services" className="block py-2">Services</NavLink>
                <NavLink to="/blog" className="block py-2">Blog</NavLink>
                <NavLink to="/contact" className="block py-2">Contact Us</NavLink>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
