import Container from "./Container";

export default function Hero() {
  return (
    <section className="bg-gray-50 py-16">
      <Container>
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Latest Tech Articles
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with modern development trends, tools, and best practices.
          </p>
        </div>
      </Container>
    </section>
  );
}
