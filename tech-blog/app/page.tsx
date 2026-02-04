import { fetchBlogs } from "../app/lib/fetchBlogs";
import Hero from "../app/components/layout/Hero";
import Container from "../app/components/layout/Container";

export default async function Home() {
  const blogs = await fetchBlogs();

  return (
    <>
      <Hero />

      <Container>
        <p className="mt-10">Total Blogs Fetched: {blogs.length}</p>
      </Container>
    </>
  );
}
