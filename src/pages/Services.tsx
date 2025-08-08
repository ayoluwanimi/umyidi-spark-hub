import { Helmet } from "react-helmet-async";

const Services = () => {
  return (
    <main className="container py-12">
      <Helmet>
        <title>Services | UMYIDI</title>
        <meta name="description" content="Programs and services empowering inclusive youth communities." />
      </Helmet>
      <h1 className="text-3xl md:text-4xl font-Display font-bold mb-4">Our Services</h1>
      <p className="text-muted-foreground max-w-2xl">We design inclusive programs, mentorship, advocacy, and research services that empower youths and persons with disabilities to thrive.</p>
    </main>
  );
};

export default Services;
