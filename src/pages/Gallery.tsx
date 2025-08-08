import { Helmet } from "react-helmet-async";

const Gallery = () => {
  return (
    <main className="container py-12">
      <Helmet>
        <title>Gallery | UMYIDI</title>
        <meta name="description" content="See moments from our youth programs, townhalls, and challenges." />
      </Helmet>
      <h1 className="text-3xl md:text-4xl font-Display font-bold mb-4">Gallery</h1>
      <p className="text-muted-foreground max-w-2xl">Explore memories from our community events and projects.</p>
    </main>
  );
};

export default Gallery;
