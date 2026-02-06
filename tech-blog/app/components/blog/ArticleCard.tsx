import Image from "next/image";
import { BlogPost } from "../../types/blog";
import { formatDate } from "../../utils/formatDate";

interface ArticleCardProps {
  blog: BlogPost;
  onClick?: () => void;
}

export default function ArticleCard({ blog, onClick }: ArticleCardProps) {
  return (
    <article
      className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative w-full h-48">
        <Image
          src={blog.photo_url}
          alt={blog.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <span className="text-sm text-blue-600 font-medium">
          {blog.category}
        </span>

        <h2 className="text-lg font-semibold mt-2">
          {blog.title}
        </h2>

        <p className="text-gray-600 text-sm mt-2 line-clamp-3">
          {blog.description}
        </p>

        <time className="block text-xs text-gray-400 mt-3">
          {formatDate(blog.created_at)}
        </time>
      </div>
    </article>
  );
}
