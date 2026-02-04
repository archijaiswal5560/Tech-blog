import { ApiResponse, BlogPost } from "../types/blog";

export async function fetchBlogs(): Promise<BlogPost[]> {
  try {
    const res = await fetch(
      "https://sample-api-black.vercel.app/api/v1/blogs",
      {
        next: { revalidate: 60 }, // enables caching & performance
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch blogs");
    }

    const data: ApiResponse = await res.json();

    // fetch EXACTLY 10 blogs
    return data.blogs.slice(0, 10);

  } catch (error) {
    console.error(error);
    return [];
  }
}
