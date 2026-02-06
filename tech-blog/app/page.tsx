"use client";

import { useEffect, useState } from "react";

import { fetchBlogs } from "../app/lib/fetchBlogs";
import { BlogPost } from "../app/types/blog";
import { filterBlogs } from "../app/utils/filterBlogs";

import Hero from "../app/components/layout/Hero";
import Container from "../app/components/layout/Container";
import ArticleCard from "../app/components/blog/ArticleCard";
import ArticleModal from "../app/components/blog/ArticleModal";
import SearchBar from "../app/components/blog/SearchBar";
import CategoryFilter from "../app/components/blog/CategoryFilter";

export default function Home() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    async function loadBlogs() {
      const data = await fetchBlogs();
      setBlogs(data);
    }

    loadBlogs();
  }, []);
  const categories = Array.from(
  new Set(blogs.map((blog) => blog.category))
);


  // 🔍 Apply search filtering
  const filteredBlogs = filterBlogs(blogs, searchTerm, activeCategory);

  return (
    <>
      <Hero />

      <Container>
        {/* Search */}
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
        <CategoryFilter
  categories={categories}
  activeCategory={activeCategory}
  onChange={setActiveCategory}
/>


        {/* Result count */}
        <p className="text-sm text-gray-500 mb-4">
          {filteredBlogs.length} result(s) found
        </p>

        {/* Blog Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <ArticleCard
              key={blog.id}
              blog={blog}
              onClick={() => setSelectedBlog(blog)}
            />
          ))}
        </section>

        {/* No results */}
        {filteredBlogs.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No results found.
          </p>
        )}
      </Container>

      {/* Modal */}
      <ArticleModal
        blog={selectedBlog}
        onClose={() => setSelectedBlog(null)}
      />
    </>
  );
}
