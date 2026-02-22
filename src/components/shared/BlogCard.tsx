import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { BlogPost } from '@/types';

interface BlogCardProps {
  blog: BlogPost;
}

export function BlogCard({ blog }: BlogCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col sm:flex-row gap-4 bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
    >
      {/* Image */}
      <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
        {/* Date Badge */}
        <div className="absolute top-3 left-3 w-12 h-12 bg-primary rounded-xl flex flex-col items-center justify-center text-white">
          <span className="text-lg font-bold leading-none">{blog.date.day}</span>
          <span className="text-xs uppercase">{blog.date.month}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 sm:py-4 sm:pr-4">
        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full mb-2">
          {blog.category}
        </span>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          <Link to="#" className="hover:text-primary transition-colors">
            {blog.title}
          </Link>
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2">{blog.excerpt}</p>
      </div>
    </motion.div>
  );
}
