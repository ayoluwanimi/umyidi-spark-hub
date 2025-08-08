import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Instagram, Facebook } from "lucide-react";
import g1 from "@/assets/gallery/gallery-1.webp";
import g2 from "@/assets/gallery/gallery-2.webp";
import g3 from "@/assets/gallery/gallery-3.webp";
import g4 from "@/assets/gallery/gallery-4.webp";
import g5 from "@/assets/gallery/gallery-5.webp";
import g6 from "@/assets/gallery/gallery-6.webp";

const Index = () => {
  return (
    <main>
      <Helmet>
        <title>UMYIDI — Empowering Youth Communities</title>
        <meta name="description" content="Giving youths from marginalized backgrounds and persons with disabilities equitable pathways to thrive." />
      </Helmet>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-hero h-[360px] md:h-[520px]" aria-hidden="true" />
        <div className="container -mt-48 md:-mt-64 relative">
          <div className="glass rounded-xl p-4 md:p-6">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <h1 className="text-3xl md:text-5xl font-Display font-bold leading-tight">
                  Empowering Youth. Building Inclusive Communities.
                </h1>
                <p className="mt-3 text-muted-foreground max-w-prose">
                  We support young people to ideate, create, and lead change across Nigeria and beyond.
                </p>
                <div className="mt-6 flex gap-3">
                  <Button variant="hero">Explore Programs</Button>
                  <a href="#mission" className="story-link relative inline-block px-2 py-2">Learn more</a>
                </div>
              </div>
              <div>
                <video
                  className="w-full rounded-lg border border-border shadow"
                  controls
                  preload="metadata"
                  aria-label="UMYIDI empowerment video"
                >
                  <source src="https://cdn.coverr.co/videos/coverr-team-celebration-1053/1080p.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <p className="sr-only">Editable caption via CMS (to be connected)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="container py-12 md:py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-Display font-bold mb-3">Our Mission</h2>
        <p className="text-lg md:text-xl text-foreground max-w-4xl mx-auto">
          Giving youths from marginalized backgrounds and persons with disabilities equitable pathways to thrive—through skills, mentorship, and community.
        </p>
      </section>

      {/* Milestones */}
      <section className="container py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <article className="rounded-lg border p-6">
            <h3 className="text-xl font-semibold">Youth Challenge</h3>
            <p className="text-muted-foreground mt-1">Our Ideate Nigeria Youth Challenge enters its 3rd year.</p>
            <a href="#" className="mt-4 inline-flex items-center gap-2 text-primary story-link relative"> <Instagram size={18} /> Instagram</a>
          </article>
          <article className="rounded-lg border p-6">
            <h3 className="text-xl font-semibold">Teens Townhall</h3>
            <p className="text-muted-foreground mt-1">Our Bi-monthly Teens Townhall meeting reaches its 2,000th milestone.</p>
          </article>
          <article className="rounded-lg border p-6">
            <h3 className="text-xl font-semibold">Ezumezu Podcast</h3>
            <p className="text-muted-foreground mt-1">We successfully launched Ezumezu Podcast, where youths recount stories.</p>
            <a href="#" className="mt-4 inline-flex items-center gap-2 text-primary story-link relative"> <Facebook size={18} /> Facebook</a>
          </article>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="container py-10">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-Display font-bold">From the Gallery</h2>
          <Button asChild variant="outline"><a href="/gallery">View Full Gallery</a></Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[g1,g2,g3,g4,g5,g6].map((src, i) => (
            <img key={i} src={src} loading="lazy" alt={`UMYIDI gallery image ${i+1}`} className="w-full h-40 md:h-56 object-cover rounded-md border" />
          ))}
        </div>
      </section>
    </main>
  );
};

export default Index;
