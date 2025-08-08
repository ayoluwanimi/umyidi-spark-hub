import { Helmet } from "react-helmet-async";

const Contact = () => {
  return (
    <main className="container py-12">
      <Helmet>
        <title>Contact Us | UMYIDI</title>
        <meta name="description" content="Get in touch with UMYIDI for programs, partnerships, and support." />
      </Helmet>
      <h1 className="text-3xl md:text-4xl font-Display font-bold mb-4">Contact Us</h1>
      <p className="text-muted-foreground max-w-2xl">We'd love to hear from you. Reach out for partnerships, programs, or inquiries.</p>
    </main>
  );
};

export default Contact;
