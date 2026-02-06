"use client";

import { BlogPost } from "../../types/blog";
import { formatDate } from "../../utils/formatDate";
import Image from "next/image";
import { useEffect } from "react";

interface ArticleModalProps {
  blog: BlogPost | null;
  onClose: () => void;
}

export default function ArticleModal({ blog, onClose }: ArticleModalProps) {

  // ESC key close
  useEffect(() => {
    function handleEsc(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  if (!blog) return null;
  if (!blog) return null;

const articleStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: blog.title,
  description: blog.description,
  image: blog.photo_url,
  author: {
    "@type": "Person",
    name: "Tech Blog Author",
  },
  publisher: {
    "@type": "Organization",
    name: "Tech Blog",
  },
  datePublished: blog.created_at,
  dateModified: blog.updated_at,
};


  return (
    <div
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-lg p-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        {/* Image */}
        <div className="relative w-full h-60 mb-4">
          <Image
            src={blog.photo_url}
            alt={blog.title}
            fill
            className="object-cover rounded"
          />
        </div>

        <span className="text-blue-600 font-medium">
          {blog.category}
        </span>

        <h2 className="text-2xl font-bold mt-2">
          {blog.title}
        </h2>

        <time className="block text-sm text-gray-400 mt-1">
          {formatDate(blog.created_at)}
        </time>

        {/* Full Content */}
        <div
          className="prose mt-4"
          dangerouslySetInnerHTML={{ __html: blog.content_html }}
        />
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(articleStructuredData),
  }}
/>

      </div>
    </div>
  );
}
