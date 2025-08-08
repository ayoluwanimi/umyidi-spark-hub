import { Helmet } from "react-helmet-async";

const Projects = () => {
  return (
    <main className="container py-12">
      <Helmet>
        <title>Projects | UMYIDI</title>
        <meta name="description" content="Discover UMYIDI projects like the Ideate Nigeria Youth Challenge and Ezumezu Podcast." />
      </Helmet>
      <h1 className="text-3xl md:text-4xl font-Display font-bold mb-4">Projects</h1>
      <p className="text-muted-foreground max-w-2xl">Learn about our flagship initiatives and their impact across communities.</p>
      <section id="ideate-nigeria" className="mt-8">
        <h2 className="text-xl font-semibold">Ideate Nigeria Youth Enterprise Challenge</h2>
        <p className="text-muted-foreground">Annual challenge spotlighting youth-led solutions.</p>
      </section>
      <section id="youth-ideas" className="mt-6">
        <h2 className="text-xl font-semibold">Youth Ideas Challenge</h2>
        <p className="text-muted-foreground">Crowdsourcing bold, inclusive youth ideas.</p>
      </section>
      <section id="ezumezu" className="mt-6">
        <h2 className="text-xl font-semibold">Ezumezu: The Podcast</h2>
        <p className="text-muted-foreground">Stories and perspectives from youths.</p>
      </section>
    </main>
  );
};

export default Projects;
