"use client";

import { useEffect, useState } from "react";

import { fetchBlogs } from "../app/lib/fetchBlogs";
import { BlogPost } from "../app/types/blog";

import Hero from "../app/components/layout/Hero";
import Container from "../app/components/layout/Container";
import ArticleCard from "../app/components/blog/ArticleCard";
import ArticleModal from "../app/components/blog/ArticleModal";

export default function Home() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  useEffect(() => {
    async function loadBlogs() {
      const data = await fetchBlogs();
      setBlogs(data);
    }

    loadBlogs();
  }, []);

  return (
    <>
      <Hero />

      <Container>
        <section className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <ArticleCard
              key={blog.id}
              blog={blog}
              onClick={() => setSelectedBlog(blog)}
            />
          ))}
        </section>
      </Container>

      {/* Modal */}
      <ArticleModal
        blog={selectedBlog}
        onClose={() => setSelectedBlog(null)}
      />
    </>
  );
}
