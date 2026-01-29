import React from "react";

const BlogCard = ({ post }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
        {post.day}
      </h2>

      <p className="text-base leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
        {post.content}
      </p>
    </div>
  );
};

export default BlogCard;
