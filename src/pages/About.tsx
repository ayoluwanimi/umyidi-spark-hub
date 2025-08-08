import { Helmet } from "react-helmet-async";

const About = () => {
  return (
    <main className="container py-12">
      <Helmet>
        <title>About UMYIDI</title>
        <meta name="description" content="UMYIDI history, mission & vision, leadership, and partnerships." />
      </Helmet>
      <h1 className="text-3xl md:text-4xl font-Display font-bold mb-4">About UMYIDI</h1>
      <section id="history" className="space-y-2">
        <h2 className="text-xl font-semibold">History</h2>
        <p className="text-muted-foreground max-w-2xl">Key moments from our journey.</p>
      </section>
      <section id="mission-vision" className="space-y-2 mt-6">
        <h2 className="text-xl font-semibold">Mission & Vision</h2>
        <p className="text-muted-foreground max-w-2xl">Empowerment, inclusivity, and community at our core.</p>
      </section>
      <section id="board" className="space-y-2 mt-6">
        <h2 className="text-xl font-semibold">Board of Directors</h2>
        <p className="text-muted-foreground max-w-2xl">Our governance and leadership team.</p>
      </section>
      <section id="youth-advisory" className="space-y-2 mt-6">
        <h2 className="text-xl font-semibold">Youth Advisory Board</h2>
        <p className="text-muted-foreground max-w-2xl">Young leaders shaping our direction.</p>
      </section>
      <section id="partnership" className="space-y-2 mt-6">
        <h2 className="text-xl font-semibold">Partnership</h2>
        <p className="text-muted-foreground max-w-2xl">Collaborate with us to scale impact.</p>
      </section>
    </main>
  );
};

export default About;
