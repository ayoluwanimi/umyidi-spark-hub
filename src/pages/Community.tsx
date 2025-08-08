import { Helmet } from "react-helmet-async";

const Community = () => {
  return (
    <main className="container py-12">
      <Helmet>
        <title>Community | UMYIDI</title>
        <meta name="description" content="Join the UMYIDI community: programs, membership, and volunteering." />
      </Helmet>
      <h1 className="text-3xl md:text-4xl font-Display font-bold mb-4">Community</h1>
      <section id="about" className="space-y-2">
        <h2 className="text-xl font-semibold">About</h2>
        <p className="text-muted-foreground max-w-2xl">We co-create with youths to build accessible, inclusive communities.</p>
      </section>
      <section id="register" className="space-y-2 mt-6">
        <h2 className="text-xl font-semibold">Register for a Program</h2>
        <p className="text-muted-foreground max-w-2xl">Sign up for upcoming workshops, challenges, and events.</p>
      </section>
      <section id="membership" className="space-y-2 mt-6">
        <h2 className="text-xl font-semibold">Become a Member/Volunteer</h2>
        <p className="text-muted-foreground max-w-2xl">Contribute your skills and time to empower others.</p>
      </section>
    </main>
  );
};

export default Community;
