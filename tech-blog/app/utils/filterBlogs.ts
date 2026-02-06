import { BlogPost } from "../types/blog";

export function filterBlogs(
  blogs: BlogPost[],
  searchTerm: string,
  category: string
): BlogPost[] {
  return blogs.filter((blog) => {
    const matchesSearch =
      !searchTerm ||
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.content_text.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });
}

