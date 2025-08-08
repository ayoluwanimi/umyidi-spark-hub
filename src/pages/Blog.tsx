import { Helmet } from "react-helmet-async";

const Blog = () => {
  return (
    <main className="container py-12">
      <Helmet>
        <title>Blog | UMYIDI</title>
        <meta name="description" content="Stories, insights, and updates from the UMYIDI community." />
      </Helmet>
      <h1 className="text-3xl md:text-4xl font-Display font-bold mb-4">Blog</h1>
      <p className="text-muted-foreground max-w-2xl">Read inspiring stories and news from our projects and community initiatives.</p>
    </main>
  );
};

export default Blog;
